from django.contrib import admin
from .models import Etudiant, Promotion, Cours, Note

@admin.register(Promotion)
class PromotionAdmin(admin.ModelAdmin):
    list_display = ('faculte', 'nom', 'niveau')
    search_fields = ('faculte', 'nom')
    list_filter = ('niveau',)

@admin.register(Cours)
class CoursAdmin(admin.ModelAdmin):
    list_display = ('code', 'intitule')
    search_fields = ('code', 'intitule')

@admin.register(Etudiant)
class EtudiantAdmin(admin.ModelAdmin):
    list_display = ('matricule', 'nom', 'promotion', 'created_at')
    search_fields = ('matricule', 'nom')
    list_filter = ('promotion', 'created_at')
    filter_horizontal = ('cours',)

@admin.register(Note)
class NoteAdmin(admin.ModelAdmin):
    list_display = ('etudiant', 'cours', 'tp', 'td', 'interrogation', 'presence', 'examen', 'date')
    search_fields = ('etudiant__nom', 'cours__intitule')
    list_filter = ('cours', 'date')

# Configuration du titre de l'administration
admin.site.site_header = "Administration Académique"
admin.site.site_title = "Portail Admin"
admin.site.index_title = "Bienvenue sur le portail d'administration"
# Fin du fichier
