import {Component, HostListener, inject, OnInit} from '@angular/core';
import {ShirtModel, Variant} from '../models/shirt.model';
import {ShirtService} from '../services/shirt.service';
import {FormsModule} from '@angular/forms';
import {BasketItem, BasketService} from '../../../../shared/basket-service';

@Component({
  selector: 'app-shoes',
  imports: [FormsModule],
  templateUrl: 'shirt.html',
  styleUrl: 'shirt.scss'
})
export class ShirtComponent implements OnInit {
  private readonly defaultQuantity = 1;
  shirts: ShirtModel[] = [];
  searchTerm = '';
  colorFilter = '';
  sizeFilter = '';
  stockFilter = 'all';
  viewMode: 'grid' | 'list' = 'grid';
  selectedShirt: ShirtModel | null = null;
  selectedVariant: Variant | null = null;
  selectedVariantIds: number[] = [];
  initialVariantId: number | null = null;
  selectedSizes: Record<string, boolean> = {};
  quantities: Record<string, number> = {};
  cartItems: { shirt: ShirtModel; variant: Variant; size: string; quantity: number }[] = [];
  cartMessage = '';
  isLoading = false;
  errorMessage = '';

  private shirtService = inject(ShirtService);
  private basketService = inject(BasketService);

  get filteredShirts(): ShirtModel[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.shirts.map((shirt) => ({
      ...shirt,
      variants: shirt.variants.filter((variant) => {
        const matchesQuery = !query || `${shirt.name} ${variant.color}`.toLowerCase().includes(query);
        const matchesColor = !this.colorFilter || variant.color === this.colorFilter;
        const matchesSize = !this.sizeFilter || variant.sizes.some((size) => size.size === this.sizeFilter && (this.stockFilter !== 'stock' || size.stock > 0));
        const matchesStock = this.stockFilter !== 'stock' || variant.sizes.some((size) => size.stock > 0);
        return matchesQuery && matchesColor && matchesSize && matchesStock;
      })
    })).filter((shirt) => shirt.variants.length > 0);
  }

  get totalVariants(): number {
    return this.shirts.reduce((count, shirt) => count + shirt.variants.length, 0);
  }

  get colors(): string[] {
    return [...new Set(this.shirts.flatMap((shirt) => shirt.variants.map((variant) => variant.color)))];
  }

  get sizes(): string[] {
    return [...new Set(this.shirts.flatMap((shirt) => shirt.variants.flatMap((variant) => variant.sizes.map((size) => size.size))))];
  }

  get totalStock(): number {
    return this.shirts.reduce((count, shirt) => count + shirt.variants.reduce((variantCount, variant) => variantCount + variant.sizes.reduce((sizeCount, size) => sizeCount + size.stock, 0), 0), 0);
  }

  openShirtDetails(shirt: ShirtModel, variant: Variant): void {
    this.selectedShirt = shirt;
    this.selectedVariant = variant;
    this.initialVariantId = variant.id;
    this.selectedVariantIds = [variant.id];
    this.selectedSizes = {};
    this.quantities = {};
    this.cartMessage = '';
  }

  selectVariant(variant: Variant): void {
    this.selectedVariant = variant;
  }

  toggleVariant(variant: Variant): void {
    this.cartMessage = '';
    if (this.selectedVariantIds.includes(variant.id)) {
      this.selectedVariantIds = this.selectedVariantIds.filter((id) => id !== variant.id);
      if (this.selectedVariant?.id === variant.id) {
        this.selectedVariant = this.selectedShirt?.variants.find((item) => this.selectedVariantIds.includes(item.id)) ?? variant;
      }
      return;
    }
    this.selectedVariantIds = [...this.selectedVariantIds, variant.id];
    this.selectedVariant = variant;
  }

  sizeKey(variantId: number, size: string): string {
    return `${variantId}:${size}`;
  }

  setSizeSelected(key: string, checked: boolean, stock: number): void {
    this.selectedSizes[key] = checked;
    if (checked) this.quantities[key] = this.quantities[key] || Math.min(this.defaultQuantity, stock);
  }

  get selectedItemCount(): number {
    if (!this.selectedShirt) return 0;
    return this.selectedShirt.variants
      .filter((variant) => this.selectedVariantIds.includes(variant.id))
      .reduce((total, variant) => total + variant.sizes.reduce((sizeTotal, size) => {
        const key = this.sizeKey(variant.id, size.size);
        return sizeTotal + (this.selectedSizes[key] ? Math.min(size.stock, Math.max(1, Number(this.quantities[key]) || this.defaultQuantity)) : 0);
      }, 0), 0);
  }

  addSelectedToCart(): void {
    if (!this.selectedShirt) return;
    const additions: typeof this.cartItems = [];

    for (const variant of this.selectedShirt.variants.filter((item) => this.selectedVariantIds.includes(item.id))) {
      for (const size of variant.sizes) {
        const key = this.sizeKey(variant.id, size.size);
        if (!this.selectedSizes[key]) continue;
        const alreadyInCart = this.cartItems.find((item) => item.shirt.id === this.selectedShirt?.id && item.variant.id === variant.id && item.size === size.size)?.quantity ?? 0;
        const quantity = Math.max(1, Math.min(Math.max(0, size.stock - alreadyInCart), Number(this.quantities[key]) || this.defaultQuantity));
        if (quantity === 0) continue;
        additions.push({ shirt: this.selectedShirt, variant, size: size.size, quantity });
      }
    }

    if (additions.length === 0) {
      this.cartMessage = 'Səbətə əlavə etmək üçün ən azı bir ölçü seçin.';
      return;
    }

    const basketItems: BasketItem[] = additions.map(({shirt, variant, size, quantity}) => ({
      productId: shirt.id,
      productName: shirt.name,
      price: shirt.price,
      currency: shirt.currency,
      variantId: variant.id,
      color: variant.color,
      colorHex: variant.colorHex,
      image: variant.image,
      size,
      quantity
    }));
    this.cartMessage = 'Məhsullar səbətə əlavə olunur...';
    this.basketService.addItems(basketItems).subscribe({
      next: () => {
        this.cartItems.push(...additions);
        const addedCount = additions.reduce((total, item) => total + item.quantity, 0);
        this.cartMessage = `${addedCount} ədəd məhsul səbətə əlavə edildi.`;
        this.selectedSizes = {};
        this.quantities = {};
        this.selectedVariantIds = this.initialVariantId === null ? [] : [this.initialVariantId];
        this.selectedVariant = this.selectedShirt?.variants.find((item) => item.id === this.initialVariantId) ?? this.selectedVariant;
      },
      error: () => {
        this.cartMessage = 'Səbətə əlavə etmək mümkün olmadı. Yenidən cəhd edin.';
      }
    });
  }

  closeShirtDetails(): void {
    this.selectedShirt = null;
    this.selectedVariant = null;
    this.selectedVariantIds = [];
    this.selectedSizes = {};
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeShirtDetails();
  }

  ngOnInit() {
    this.getShirts();
  }

  getShirts(){
    this.isLoading = true;

    this.shirtService.getAllShirts().subscribe({
      next: (response) => {
        this.shirts = response;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Məhsulları yükləmək mümkün olmadı'
        this.isLoading = false;
        console.log(error);
      }
    })
  }
}
