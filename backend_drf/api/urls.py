from django.urls import path
from .views import ProductListView, CartView, CheckoutView

urlpatterns = [
    path('products/', ProductListView.as_view(), name='product-list'),
    
    path('cart/', CartView.as_view(), name='cart'),
    path('cart/<int:item_id>/', CartView.as_view(), name='cart-item'),
    path('checkout/', CheckoutView.as_view(), name='checkout'),
]
