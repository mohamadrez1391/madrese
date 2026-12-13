from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    NewsArticleViewSet, NoticeViewSet,
    GalleryCategoryViewSet, GalleryImageViewSet
)

router = DefaultRouter()
router.register(r'articles', NewsArticleViewSet, basename='news-article')
router.register(r'notices', NoticeViewSet, basename='notice')
router.register(r'gallery-categories', GalleryCategoryViewSet, basename='gallery-category')
router.register(r'gallery-images', GalleryImageViewSet, basename='gallery-image')

urlpatterns = [
    path('', include(router.urls)),
]
