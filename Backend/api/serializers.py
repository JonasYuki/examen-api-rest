from rest_framework import serializers
from .models import Etudiant, Promotion, Cours, Note

class PromotionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Promotion
        fields = '__all__'

class CoursSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cours
        fields = '__all__'

class NoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Note
        fields = '__all__'

class EtudiantSerializer(serializers.ModelSerializer):
    promotion_details = PromotionSerializer(source='promotion', read_only=True)
    
    class Meta:
        model = Etudiant
        fields = '__all__'
        read_only_fields = ['matricule']
