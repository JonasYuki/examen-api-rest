import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from api.models import Promotion, Cours

def seed():
    data = {
        "Sciences Informatiques": [
            ("Informatique Appliquée à la Gestion des Entreprises (IAGE)", ["Algorithmique", "Bases de données", "Comptabilité"]),
            ("Génie Logiciel", ["Programmation Orientée Objet", "Génie Logiciel Avancé", "Architecture Web"]),
            ("Intelligence Artificielle (IA) & Data Science", ["Mathématiques appliquées", "Machine Learning", "Deep Learning"]),
            ("Systèmes & Réseaux (et Administration IT)", ["Réseaux Informatiques", "Cybersécurité", "Administration Linux"])
        ],
        "Sciences Économiques et Management": [
            ("Gestion Financière / Finance & Banque", ["Microéconomie", "Analyse Financière", "Droit bancaire"]),
            ("Gestion des Ressources Humaines (GRH)", ["Psychologie du travail", "Droit du travail", "Gestion des conflits"]),
            ("Gestion Marketing & Communication commerciale", ["Marketing digital", "Stratégie de communication", "Comportement du consommateur"])
        ],
        "Polytechnique (Ingénierie)": [
            ("Électromécanique", ["Physique", "Thermodynamique", "Circuits électriques"]),
            ("Sciences et Techniques Minières", ["Géologie", "Exploitation minière", "Métallurgie"]),
            ("Génie des Matériaux et Procédés", ["Chimie des matériaux", "Résistance des matériaux", "Thermique"])
        ],
        "Architecture (Art & Design)": [
            ("Architecture", ["Dessin technique", "Histoire de l'architecture", "Design d'intérieur"])
        ],
        "Sciences de l'Information et de la Communication": [
            ("Communication des Organisations", ["Théories de la communication", "Relations Publiques", "Sémiologie"]),
            ("Journalisme et MultiMédia", ["Écriture journalistique", "Éthique des médias", "Montage vidéo"]),
            ("MultiMédia et Communication Digitale", ["Design UX/UI", "Community Management", "Création de contenu"])
        ],
        "Droit (Sciences Juridiques)": [
            ("Droit Privé et Judiciaire", ["Droit civil", "Procédure pénale", "Droit de la famille"]),
            ("Droit Économique et Social", ["Droit des sociétés", "Droit du travail", "Droit commercial"]),
            ("Droit Public", ["Droit constitutionnel", "Droit administratif", "Droit international"])
        ],
        "Lettres et Sciences Humaines": [
            ("Langues et Informatique Appliquées", ["Anglais des affaires", "Traduction", "Négociation interculturelle"])
        ],
        "Théologie (Sciences Religieuses)": [
            ("Option Pastorale", ["Études bibliques", "Leadership spirituel", "Théologie systématique"])
        ]
    }

    niveaux = ["Preparatoire", "Bac1", "Bac2", "Bac3", "Bac4", "Master 1", "Master 2"]

    print("Suppression des anciennes données...")
    Promotion.objects.all().delete()
    Cours.objects.all().delete()

    print("Génération en cours...")
    for faculte, filieres in data.items():
        for filiere, cours_list in filieres:
            # Pour chaque filière, on crée toutes les promotions (niveaux)
            for niveau in niveaux:
                promo = Promotion.objects.create(
                    nom=filiere,
                    faculte=faculte,
                    niveau=niveau,
                    annee=2026
                )
                
                # Création des cours associés à cette spécialité
                # Pour éviter les doublons de code cours, on ajoute un suffixe
                for i, intitule in enumerate(cours_list):
                    # Ex de code: IAGE-BAC1-01
                    code = f"{filiere[:4].upper().strip()}-{niveau[:4].upper()}-0{i+1}"
                    # Utiliser get_or_create pour ne pas dupliquer les cours si générés globalement
                    Cours.objects.get_or_create(
                        code=code,
                        defaults={'intitule': intitule, 'promotion': promo}
                    )
    print("Base de données remplie avec succès ! 🎉")

if __name__ == '__main__':
    seed()
