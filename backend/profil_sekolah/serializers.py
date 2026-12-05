
from rest_framework import serializers
from .models import ProfilSekolah, HeroSlide


class HeroSlideSerializer(serializers.ModelSerializer):
    class Meta:
        model = HeroSlide
        fields = ('id', 'image', 'caption', 'order', 'is_active', 'created_at')


class ProfilSekolahSerializer(serializers.ModelSerializer):
    slides = HeroSlideSerializer(many=True, read_only=True)

    class Meta:
        model = ProfilSekolah
        fields = '__all__'
