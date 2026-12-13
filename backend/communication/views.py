from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from .models import Message, Notification, SupportTicket
from .serializers import MessageSerializer, NotificationSerializer, SupportTicketSerializer
from accounts.permissions import IsSupport, IsAdminRole

class MessageViewSet(viewsets.ModelViewSet):
    queryset = Message.objects.all()
    serializer_class = MessageSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['is_read', 'recipient', 'sender']

    def get_queryset(self):
        user = self.request.user
        return Message.objects.filter(Q(sender=user) | Q(recipient=user))

    def perform_create(self, serializer):
        message = serializer.save(sender=self.request.user)
        # Automatically trigger notification for recipient
        Notification.objects.create(
            user=message.recipient,
            title="پیام داخلی جدید",
            content=f"شما یک پیام جدید از طرف {self.request.user.get_full_name() or self.request.user.username} دریافت کردید.",
            notification_type=Notification.Type.MESSAGE
        )

    @action(detail=True, methods=['post'])
    def mark_as_read(self, request, pk=None):
        msg = self.get_object()
        if msg.recipient == request.user:
            msg.is_read = True
            msg.save()
            return Response({'status': 'پیام خوانده شد'})
        return Response({'error': 'عدم دسترسی'}, status=status.HTTP_403_FORBIDDEN)


class NotificationViewSet(viewsets.ModelViewSet):
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['is_read', 'notification_type']

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)

    @action(detail=False, methods=['post'])
    def mark_all_read(self, request):
        Notification.objects.filter(user=request.user, is_read=False).update(is_read=True)
        return Response({'status': 'تمام اعلان‌ها خوانده شدند'})


class SupportTicketViewSet(viewsets.ModelViewSet):
    queryset = SupportTicket.objects.all()
    serializer_class = SupportTicketSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['status', 'priority', 'department']

    def get_queryset(self):
        user = self.request.user
        if user.is_support or user.is_admin_role:
            return SupportTicket.objects.all()
        return SupportTicket.objects.filter(user=user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=['post'], permission_classes=[IsSupport])
    def reply(self, request, pk=None):
        ticket = self.get_object()
        response_text = request.data.get('admin_response')
        new_status = request.data.get('status', SupportTicket.Status.ANSWERED)
        
        if not response_text:
            return Response({'error': 'متن پاسخ الزامی است'}, status=status.HTTP_400_BAD_REQUEST)

        ticket.admin_response = response_text
        ticket.status = new_status
        ticket.assigned_support = request.user
        ticket.save()

        # Create notification for ticket creator
        Notification.objects.create(
            user=ticket.user,
            title=f"پاسخ به تیکت #{ticket.id}",
            content=f"پشتیبانی مدرسه به تیکت شما با موضوع «{ticket.subject}» پاسخ داد.",
            notification_type=Notification.Type.NOTICE
        )

        return Response({'status': 'پاسخ با موفقیت ثبت شد و به کاربر اطلاع‌رسانی گردید.'})
