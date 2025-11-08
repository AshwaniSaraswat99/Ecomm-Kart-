from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.utils import timezone
from .models import Product, CartItem

class ProductListView(APIView):
    def get(self, request):
        products = [
            {'id':1, 'name':'Product 1', 'price':10.99},
            {'id': 2, 'name': 'Product 2' , 'price': 15.49},
            {'id':3, 'name': 'Product 3','price':20.00},
            {'id':4, 'name': 'Product 4','price':25.99},
            {'id':5, 'name': 'Product 5','price': 30.50},
        ]
        return Response(products)

class CartView(APIView):
    def get(self, request):
        cart_items= CartItem.objects.all()
        cart_data =[]
        total=0
        for item in cart_items:
            cart_data.append({
                'id':item.id,
                'productId':item.product.id,
                'name':item.product.name,
                'price':float(item.product.price),
                'qty':item.quantity
            })
            total += float(item.product.price)* item.quantity
        return Response({'cartItems': cart_data, 'total': total})

    def post(self, request):
        product_id = request.data.get('productId')
        qty = request.data.get('qty',1)
        try:
            product = Product.objects.get(id=product_id)
            cart_item, created = CartItem.objects.get_or_create(
                product=product,
                defaults={'quantity': qty}
            )
            if not created:
                cart_item.quantity += qty
                cart_item.save()
            return Response({'message': 'Item added to cart', 'productId': product_id, 'qty': qty}, status=status.HTTP_201_CREATED)
        except Product.DoesNotExist:
            return Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)

    def delete(self, request, item_id):
        try:
            cart_item = CartItem.objects.get(id=item_id)
            cart_item.delete()
            return Response({'message': 'Item removed from cart', 'id': item_id})
        except CartItem.DoesNotExist:
            return Response({'error': 'Cart item not found'}, status=status.HTTP_404_NOT_FOUND)

class CheckoutView(APIView):
    def post(self, request):
        cart_items = request.data.get('cartItems', [])
        total = sum(item['price'] * item['qty'] for item in cart_items)
        receipt = {
            'total': total,
            'timestamp': timezone.now().isoformat(),
            'items': cart_items
        }
        return Response(receipt, status=status.HTTP_200_OK)
