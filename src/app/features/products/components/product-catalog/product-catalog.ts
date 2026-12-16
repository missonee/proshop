import { Component, computed, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ProductSummary } from '../../models/product';
import {
  ProductSortField,
  PRODUCT_SORT_FIELDS,
  PRODUCT_SORT_ORDER,
  ProductSortOrder,
} from '../../constants/product.constants';
import {
  loadProductCategories,
  loadProducts,
} from '../../../../store/product/product.actions';
import {
  selectProductCategories,
  selectProductCategoriesError,
  selectProductCategory,
  selectError,
  selectLoading,
  selectProductLimit,
  selectProductSortBy,
  selectProductSortOrder,
  selectProductSkip,
  selectProductTotal,
  selectProducts,
} from '../../../../store/product/product.selectors';
import { AsyncPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ProductCard } from '../../../../shared/components/product-card/product-card';
import { HeroSection } from '../../../../shared/components/hero-section/hero-section';
import { PRODUCT_PAGE_SIZE } from '../../constants/product.constants';

const SORT_REQUESTS: Record<
  string,
  { sortBy: ProductSortField | null; order: ProductSortOrder }
> = {
  default: { sortBy: null, order: PRODUCT_SORT_ORDER.ASC },
  'title-asc': {
    sortBy: PRODUCT_SORT_FIELDS.TITLE,
    order: PRODUCT_SORT_ORDER.ASC,
  },
  'price-asc': {
    sortBy: PRODUCT_SORT_FIELDS.PRICE,
    order: PRODUCT_SORT_ORDER.ASC,
  },
  'price-desc': {
    sortBy: PRODUCT_SORT_FIELDS.PRICE,
    order: PRODUCT_SORT_ORDER.DESC,
  },
  'rating-desc': {
    sortBy: PRODUCT_SORT_FIELDS.RATING,
    order: PRODUCT_SORT_ORDER.DESC,
  },
};

@Component({
  imports: [AsyncPipe, MatButtonModule, MatIconModule, ProductCard, HeroSection],
  selector: 'app-product-catalog',
  styleUrl: './product-catalog.scss',
  templateUrl: './product-catalog.html',
})
export class ProductCatalog implements OnInit {
  private readonly store = inject(Store);

  @ViewChild('collectionSection')
  private collectionSection!: ElementRef<HTMLElement>;

  readonly products$: Observable<ProductSummary[]> = this.store.select(selectProducts);
  readonly loading$ = this.store.select(selectLoading);
  readonly error$ = this.store.select(selectError);
  readonly categories$ = this.store.select(selectProductCategories);
  readonly categoriesError$ = this.store.select(selectProductCategoriesError);
  readonly total = this.store.selectSignal(selectProductTotal);
  private readonly skip = this.store.selectSignal(selectProductSkip);
  private readonly limit = this.store.selectSignal(selectProductLimit);
  readonly category = this.store.selectSignal(selectProductCategory);
  readonly sortBy = this.store.selectSignal(selectProductSortBy);
  readonly sortOrder = this.store.selectSignal(selectProductSortOrder);
  readonly selectedSort = computed(() =>
    this.sortBy() ? `${this.sortBy()}-${this.sortOrder()}` : 'default',
  );
  readonly currentPage = computed(() => Math.floor(this.skip() / this.limit()) + 1);
  readonly pageCount = computed(() => Math.ceil(this.total() / this.limit()));

  ngOnInit(): void {
    this.store.dispatch(loadProductCategories());
    this.loadPage(0);
  }

  scrollToCollection(event: MouseEvent): void {
    event.preventDefault();
    this.collectionSection.nativeElement.scrollIntoView({
      behavior: 'auto',
      block: 'start',
    });
  }

  previousPage(): void {
    this.loadPage(Math.max(0, this.skip() - this.limit()));
  }

  nextPage(): void {
    const limit = this.limit();
    const nextSkip = this.skip() + limit;

    if (nextSkip < this.total()) {
      this.loadPage(nextSkip);
    }
  }

  changeCategory(category: string): void {
    this.loadPage(0, category || null);
  }

  changeSort(option: string): void {
    const sort = SORT_REQUESTS[option] ?? SORT_REQUESTS['default'];
    this.loadPage(0, this.category(), sort.sortBy, sort.order);
  }

  private loadPage(
    skip: number,
    category = this.category(),
    sortBy = this.sortBy(),
    order = this.sortOrder(),
  ): void {
    this.store.dispatch(
      loadProducts({
        limit: PRODUCT_PAGE_SIZE,
        skip,
        category,
        sortBy,
        order,
      }),
    );
  }
}
