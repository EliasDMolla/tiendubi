import { sectors, sectorPages, home, business, sales, shop } from './features/landing/seo-pages';
import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';

const salesSections = ['inicio', 'contenido', 'crear-link', 'como-funciona', 'posibilidades', 'beneficios', 'planes', 'preguntas', 'contacto'];

export const routes: Routes = [
	{
		path: home.route,
		pathMatch: 'full',
		canActivate: [(route) => {
			const { fragment, queryParams } = route;
			return fragment && salesSections.includes(fragment)
				? inject(Router).createUrlTree(['/ventas-online'], { fragment, queryParams })
				: true;
		}],
		loadComponent: () => import('./features/landing/home.component').then(m => m.HomeComponent)
	},
	{
		path: business.route,
		pathMatch: 'full',
		loadComponent: () => import('./features/landing/enterprise.component').then(m => m.EnterpriseComponent)
	},
	{
		path: shop.route,
		pathMatch: 'full',
		data: { preload: true },
		loadComponent: () => import('./features/landing/commerce.component').then((module) => module.CommerceComponent)
	},
	...sectors.map(sector => ({
		path: sectorPages[sector].route,
		data: { sector },
		loadComponent: () => import('./features/landing/sector.component').then(m => m.SectorComponent)
	})),
	{
		path: sales.route,
		pathMatch: 'full',
		data: { preload: true },
		loadComponent: () =>
			import('./features/landing/pages/landing-page/landing-page.component').then(
				(module) => module.LandingPageComponent
			)
	},
	{
		path: 'auth/verify-email',
		loadComponent: () =>
			import('./features/auth/pages/verify-email-page/verify-email-page.component').then(
				(module) => module.VerifyEmailPageComponent
			)
	},
	{ path: 'landing', redirectTo: 'ventas-online', pathMatch: 'full' },
	{
		path: 'reset-password',
		loadComponent: () =>
			import('./features/auth/pages/reset-password-page/reset-password-page.component').then(
				(module) => module.ResetPasswordPageComponent
			)
	},
	{
		path: 'auth',
		loadComponent: () =>
			import('./features/auth/pages/auth-page/auth-page.component').then(
				(module) => module.AuthPageComponent
			)
	},
	{
		path: 'mercadopago/callback',
		loadComponent: () =>
			import('./features/payments/pages/mercadopago-callback-page/mercadopago-callback-page.component').then(
				(module) => module.MercadoPagoCallbackPageComponent
			)
	},
	{ path: 'market-events', redirectTo: '', pathMatch: 'full' },
	{ path: 'market-photo', redirectTo: '', pathMatch: 'full' },
	{
		path: 'panel',
		loadChildren: () => import('./features/panel/panel.routes').then((module) => module.PANEL_ROUTES)
	},
	{
		path: '',
		loadChildren: () => import('./features/market/market.routes').then((module) => module.MARKET_ROUTES)
	},
	{ path: '**', redirectTo: '' }
];
