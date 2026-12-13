from rest_framework import serializers
from .models import NewsArticle, Notice, GalleryCategory, GalleryImage

class NewsArticleSerializer(serializers.ModelSerializer):
    author_name = serializers.SerializerMethodField()
    category_display = serializers.CharField(source='get_category_display', read_only=True)

    class Meta:
        model = NewsArticle
        fields = [
            'id', 'title', 'slug', 'category', 'category_display', 'summary',
            'content', 'cover_image', 'author', 'author_name', 'is_published',
            'views_count', 'created_at', 'updated_at'
        ]
        read_only_fields = ['author', 'views_count', 'created_at', 'updated_at']

    def get_author_name(self, obj):
        if obj.author:
            return obj.author.get_full_name() or obj.author.username
        return "روابط عمومی سمپاد"


class NoticeSerializer(serializers.ModelSerializer):
    target_display = serializers.CharField(source='get_target_audience_display', read_only=True)
    created_by_name = serializers.SerializerMethodField()

    class Meta:
        model = Notice
        fields = ['id', 'title', 'body', 'target_audience', 'target_display', 'is_important', 'created_by', 'created_by_name', 'created_at', 'expires_at']
        read_only_fields = ['created_by', 'created_at']

    def get_created_by_name(self, obj):
        if obj.created_by:
            return obj.created_by.get_full_name() or obj.created_by.username
        return "مدیریت مدرسه"


class GalleryImageSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = GalleryImage
        fields = ['id', 'category', 'category_name', 'title', 'image_file', 'description', 'uploaded_at']


class GalleryCategorySerializer(serializers.ModelSerializer):
    images = GalleryImageSerializer(many=True, read_only=True)
    images_count = serializers.IntegerField(source='images.count', read_only=True)

    class Meta:
        model = GalleryCategory
        fields = ['id', 'name', 'description', 'images_count', 'images']
