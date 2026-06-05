import datetime
from django.db import models

class Promotion(models.Model):
    nom = models.CharField(max_length=100) # Ex: IAGE, Génie Logiciel
    faculte = models.CharField(max_length=200, default="Non spécifié")
    niveau = models.CharField(max_length=50, default="Bac1")
    annee = models.IntegerField(default=2026)

    def __str__(self):
        return f"{self.faculte} - {self.nom} ({self.niveau})"

class Cours(models.Model):
    code = models.CharField(max_length=20, unique=True)
    intitule = models.CharField(max_length=200)
    promotion = models.ForeignKey(Promotion, on_delete=models.CASCADE, related_name='cours_promo', null=True, blank=True)

    def __str__(self):
        return f"{self.code} - {self.intitule}"

class Etudiant(models.Model):
    matricule = models.CharField(max_length=50, unique=True, blank=True)
    nom = models.CharField(max_length=100)
    promotion = models.ForeignKey(Promotion, on_delete=models.CASCADE, related_name='etudiants')
    cours = models.ManyToManyField(Cours, related_name='etudiants_inscrits', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.matricule:
            super().save(*args, **kwargs) # Sauvegarde initiale pour obtenir l'ID
            annee = str(datetime.datetime.now().year)
            promo_code = f"{self.promotion.id:02d}"[-2:]
            num_etudiant = f"{self.id:04d}"[-4:]
            self.matricule = f"{annee}{promo_code}{num_etudiant}"
            super().save(update_fields=['matricule'])
        else:
            super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.matricule} - {self.nom}"

class Note(models.Model):
    etudiant = models.ForeignKey(Etudiant, on_delete=models.CASCADE, related_name='notes')
    cours = models.ForeignKey(Cours, on_delete=models.CASCADE, related_name='notes_cours')
    tp = models.FloatField(default=0.0) # sur 10
    td = models.FloatField(default=0.0) # sur 10
    interrogation = models.FloatField(default=0.0) # sur 20
    presence = models.FloatField(default=0.0) # sur 10
    examen = models.FloatField(default=0.0) # sur 50
    date = models.DateField(auto_now_add=True)

    @property
    def moyenne_annuelle(self):
        return self.tp + self.td + self.interrogation + self.presence # sur 50

    @property
    def deliberation(self):
        return (self.moyenne_annuelle + self.examen) / 5 # sur 20

    def __str__(self):
        return f"Notes globales de {self.etudiant} en {self.cours}"
