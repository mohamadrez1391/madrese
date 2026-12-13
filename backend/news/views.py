from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import F
from .models import NewsArticle, Notice, GalleryCategory, GalleryImage
from .serializers import (
    NewsArticleSerializer, NoticeSerializer,
    GalleryCategorySerializer, GalleryImageSerializer
)
from accounts.permissions import IsVicePrincipalOrAdmin

class NewsArticleViewSet(viewsets.ModelViewSet):
    queryset = NewsArticle.objects.filter(is_published=True)
    serializer_class = NewsArticleSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filterset_fields = ['category', 'is_published']
    search_fields = ['title', 'summary', 'content']
    lookup_field = 'slug'

    def get_queryset(self):
        if self.request.user and self.request.user.is_authenticated and (self.request.user.is_admin_role or self.request.user.is_vice_principal):
            return NewsArticle.objects.all()
        return NewsArticle.objects.filter(is_published=True)

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsVicePrincipalOrAdmin()]
        return [permissions.AllowAny()]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        # Increment view count
        NewsArticle.objects.filter(pk=instance.pk).update(views_count=F('views_count') + 1)
        instance.refresh_from_db()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)


class NoticeViewSet(viewsets.ModelViewSet):
    queryset = Notice.objects.all()
    serializer_class = NoticeSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filterset_fields = ['target_audience', 'is_important']

    def get_queryset(self):
        user = self.request.user
        if not user or not user.is_authenticated:
            return Notice.objects.filter(target_audience=Notice.TargetAudience.ALL)
        
        if user.is_admin_role or user.is_vice_principal:
            return Notice.objects.all()
        elif user.is_student:
            return Notice.objects.filter(target_audience__in=[Notice.TargetAudience.ALL, Notice.TargetAudience.STUDENTS])
        elif user.is_teacher:
            return Notice.objects.filter(target_audience__in=[Notice.TargetAudience.ALL, Notice.TargetAudience.TEACHERS])
        elif user.is_parent:
            return Notice.objects.filter(target_audience__in=[Notice.TargetAudience.ALL, Notice.TargetAudience.PARENTS])
        return Notice.objects.filter(target_audience=Notice.TargetAudience.ALL)

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsVicePrincipalOrAdmin()]
        return [permissions.AllowAny()]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class GalleryCategoryViewSet(viewsets.ModelViewSet):
    queryset = GalleryCategory.objects.all()
    serializer_class = GalleryCategorySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsVicePrincipalOrAdmin()]
        return [permissions.AllowAny()]


class GalleryImageViewSet(viewsets.ModelViewSet):
    queryset = GalleryImage.objects.all()
    serializer_class = GalleryImageSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filterset_fields = ['category']

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsVicePrincipalOrAdmin()]
        return [permissions.AllowAny()]
