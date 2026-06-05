from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import EtudiantViewSet, PromotionViewSet, CoursViewSet, NoteViewSet
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

router = DefaultRouter()
router.register(r'etudiants', EtudiantViewSet)
router.register(r'cours', CoursViewSet)
router.register(r'promotions', PromotionViewSet)
router.register(r'notes', NoteViewSet)

urlpatterns = [
    path('', include(router.urls)),
    # Endpoints pour la sécurité JWT
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
