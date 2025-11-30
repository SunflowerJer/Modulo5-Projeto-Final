import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

const PT_TRANSLATIONS = {
  header: {
    title: 'Banca Lado B',
    catalog: 'Catálogo',
    cart: 'Carrinho',
    login: 'Login',
    register: 'Cadastrar',
    logout: 'Sair',
    admin: 'Admin',
    language_pt: 'PT',
    language_en: 'EN',
  },
  login: {
    title: 'Login do Usuário',
    email: 'Email',
    password: 'Senha',
    button: 'Entrar',
  },
  register: {
    title: 'Cadastro de Usuário',
    name: 'Nome',
    email: 'Email',
    password: 'Senha',
    confirm: 'Confirmar senha',
    type: 'Tipo de usuário',
    button: 'Cadastrar',
  },
  catalog: {
    title: 'Catálogo de Filmes',
    addToCart: 'Adicionar ao carrinho',
    stock: 'Estoque',
  },
  cart: {
    title: 'Carrinho de Compras',
    empty: 'Seu carrinho está vazio.',
    clear: 'Esvaziar carrinho',
    finish: 'Finalizar compra',
    remove: 'Remover',
    total: 'Total',
  },
  admin: {
    title: 'Área Administrativa',
    addTitle: 'Título do Filme*',
    addPrice: 'Preço*',
    addStock: 'Estoque*',
    addImage: 'URL imagem',
    addButton: 'Adicionar Filme',
    listTitle: 'Catálogo de Filmes',
    edit: 'Editar',
    remove: 'Remover',
  },
};

const EN_TRANSLATIONS = {
  header: {
    title: 'Banca Lado B',
    catalog: 'Catalog',
    cart: 'Cart',
    login: 'Login',
    register: 'Sign up',
    logout: 'Logout',
    admin: 'Admin',
    language_pt: 'PT',
    language_en: 'EN',
  },
  login: {
    title: 'User Login',
    email: 'Email',
    password: 'Password',
    button: 'Sign in',
  },
  register: {
    title: 'User Registration',
    name: 'Name',
    email: 'Email',
    password: 'Password',
    confirm: 'Confirm password',
    type: 'User type',
    button: 'Sign up',
  },
  catalog: {
    title: 'Movie Catalog',
    addToCart: 'Add to cart',
    stock: 'Stock',
  },
  cart: {
    title: 'Shopping Cart',
    empty: 'Your cart is empty.',
    clear: 'Clear cart',
    finish: 'Checkout',
    remove: 'Remove',
    total: 'Total',
  },
  admin: {
    title: 'Admin Area',
    addTitle: 'Movie title*',
    addPrice: 'Price*',
    addStock: 'Stock*',
    addImage: 'Image URL',
    addButton: 'Add Movie',
    listTitle: 'Movie Catalog',
    edit: 'Edit',
    remove: 'Remove',
  },
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  private currentLang: 'pt' | 'en' = 'pt';

  constructor(private translate: TranslateService) {}

  init() {
    this.translate.setTranslation('pt', PT_TRANSLATIONS, true);
    this.translate.setTranslation('en', EN_TRANSLATIONS, true);

    const saved = (localStorage.getItem('lang') as 'pt' | 'en') || 'pt';
    this.setLanguage(saved);
  }

  setLanguage(lang: 'pt' | 'en') {
    this.currentLang = lang;
    localStorage.setItem('lang', lang);
    this.translate.use(lang);
  }

  get language(): 'pt' | 'en' {
    return this.currentLang;
  }
}