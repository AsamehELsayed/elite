import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\GuestController::products
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
export const products = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: products.url(args, options),
    method: 'get',
})

products.definition = {
    methods: ["get","head"],
    url: '/category/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\GuestController::products
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
products.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    slug: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        slug: args.slug,
                }

    return products.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\GuestController::products
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
products.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: products.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\GuestController::products
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
products.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: products.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\GuestController::products
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
    const productsForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: products.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\GuestController::products
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
        productsForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: products.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\GuestController::products
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
        productsForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: products.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    products.form = productsForm
const category = {
    products: Object.assign(products, products),
}

export default category