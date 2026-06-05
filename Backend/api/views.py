from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Avg
from .models import Etudiant, Promotion, Cours, Note
from .serializers import EtudiantSerializer, PromotionSerializer, CoursSerializer, NoteSerializer

class PromotionViewSet(viewsets.ModelViewSet):
    queryset = Promotion.objects.all()
    serializer_class = PromotionSerializer
    permission_classes = [IsAuthenticated]

class CoursViewSet(viewsets.ModelViewSet):
    queryset = Cours.objects.all()
    serializer_class = CoursSerializer
    permission_classes = [IsAuthenticated]

class NoteViewSet(viewsets.ModelViewSet):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer
    permission_classes = [IsAuthenticated]

class EtudiantViewSet(viewsets.ModelViewSet):
    queryset = Etudiant.objects.all()
    serializer_class = EtudiantSerializer
    permission_classes = [IsAuthenticated]

    @action(detail=True, methods=['get'])
    def moyenne(self, request, pk=None):
        etudiant = self.get_object()
        notes = etudiant.notes.all()
        
        if not notes.exists():
            return Response({'etudiant_id': etudiant.id, 'matricule': etudiant.matricule, 'moyenne': 0})
        
        # Somme des (tp + td + interrogation + presence + examen)/5
        total_sum = sum([(n.tp + n.td + n.interrogation + n.presence + n.examen)/5 for n in notes])
        avg = total_sum / notes.count()
        
        return Response({
            'etudiant_id': etudiant.id,
            'matricule': etudiant.matricule,
            'moyenne': avg
        })
