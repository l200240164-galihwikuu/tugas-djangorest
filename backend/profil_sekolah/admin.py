
from django.contrib import admin
from .models import ProfilSekolah, HeroSlide


class HeroSlideInline(admin.TabularInline):
    model = HeroSlide
    extra = 1
    fields = ('image', 'caption', 'order', 'is_active')


@admin.register(HeroSlide)
class HeroSlideAdmin(admin.ModelAdmin):
    list_display = ('sekolah', 'caption', 'order', 'is_active', 'created_at')
    list_filter = ('is_active', 'sekolah')
    search_fields = ('sekolah__nama_sekolah', 'caption')
    ordering = ('sekolah', 'order')


@admin.register(ProfilSekolah)
class ProfilSekolahAdmin(admin.ModelAdmin):
    list_display = (
        'nama_sekolah',
        'nama_singkat',
        'email',
        'nomor_telepon',
        'diperbarui_pada',
    )

    search_fields = (
        'nama_sekolah',
        'nama_singkat',
        'alamat',
    )

    fieldsets = (
        ('Informasi Sekolah', {
            'fields': (
                'nama_sekolah',
                'nama_singkat',
                'deskripsi',
                'tentang_sekolah',
                'sejarah',
                'visi',
                'misi',
            ),
        }),
        ('Identitas Visual', {
            'fields': (
                'logo',
            ),
        }),
        ('Informasi Kontak', {
            'fields': (
                'alamat',
                'email',
                'nomor_telepon',
            ),
        }),
        ('Lokasi Sekolah', {
            'fields': (
                'latitude',
                'longitude',
                'google_maps_url',
            ),
        }),
        ('Informasi Sistem', {
            'fields': (
                'diperbarui_pada',
            ),
        }),
    )

    inlines = (HeroSlideInline,)

    readonly_fields = (
        'diperbarui_pada',
    )
