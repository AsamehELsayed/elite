import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\GuestController::index
 * @see app/Http/Controllers/GuestController.php:21
 * @route '/'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\GuestController::index
 * @see app/Http/Controllers/GuestController.php:21
 * @route '/'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\GuestController::index
 * @see app/Http/Controllers/GuestController.php:21
 * @route '/'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\GuestController::index
 * @see app/Http/Controllers/GuestController.php:21
 * @route '/'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\GuestController::index
 * @see app/Http/Controllers/GuestController.php:21
 * @route '/'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\GuestController::index
 * @see app/Http/Controllers/GuestController.php:21
 * @route '/'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\GuestController::index
 * @see app/Http/Controllers/GuestController.php:21
 * @route '/'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\GuestController::categories
 * @see app/Http/Controllers/GuestController.php:88
 * @route '/categories'
 */
export const categories = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: categories.url(options),
    method: 'get',
})

categories.definition = {
    methods: ["get","head"],
    url: '/categories',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\GuestController::categories
 * @see app/Http/Controllers/GuestController.php:88
 * @route '/categories'
 */
categories.url = (options?: RouteQueryOptions) => {
    return categories.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\GuestController::categories
 * @see app/Http/Controllers/GuestController.php:88
 * @route '/categories'
 */
categories.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: categories.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\GuestController::categories
 * @see app/Http/Controllers/GuestController.php:88
 * @route '/categories'
 */
categories.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: categories.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\GuestController::categories
 * @see app/Http/Controllers/GuestController.php:88
 * @route '/categories'
 */
    const categoriesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: categories.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\GuestController::categories
 * @see app/Http/Controllers/GuestController.php:88
 * @route '/categories'
 */
        categoriesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: categories.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\GuestController::categories
 * @see app/Http/Controllers/GuestController.php:88
 * @route '/categories'
 */
        categoriesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: categories.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    categories.form = categoriesForm
/**
* @see \App\Http\Controllers\GuestController::categoryProducts
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
export const categoryProducts = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: categoryProducts.url(args, options),
    method: 'get',
})

categoryProducts.definition = {
    methods: ["get","head"],
    url: '/category/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\GuestController::categoryProducts
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
categoryProducts.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return categoryProducts.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\GuestController::categoryProducts
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
categoryProducts.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: categoryProducts.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\GuestController::categoryProducts
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
categoryProducts.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: categoryProducts.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\GuestController::categoryProducts
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
    const categoryProductsForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: categoryProducts.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\GuestController::categoryProducts
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
        categoryProductsForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: categoryProducts.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\GuestController::categoryProducts
 * @see app/Http/Controllers/GuestController.php:101
 * @route '/category/{slug}'
 */
        categoryProductsForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: categoryProducts.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    categoryProducts.form = categoryProductsForm
/**
* @see \App\Http\Controllers\GuestController::showProduct
 * @see app/Http/Controllers/GuestController.php:67
 * @route '/product/{slug}'
 */
export const showProduct = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showProduct.url(args, options),
    method: 'get',
})

showProduct.definition = {
    methods: ["get","head"],
    url: '/product/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\GuestController::showProduct
 * @see app/Http/Controllers/GuestController.php:67
 * @route '/product/{slug}'
 */
showProduct.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return showProduct.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\GuestController::showProduct
 * @see app/Http/Controllers/GuestController.php:67
 * @route '/product/{slug}'
 */
showProduct.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showProduct.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\GuestController::showProduct
 * @see app/Http/Controllers/GuestController.php:67
 * @route '/product/{slug}'
 */
showProduct.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showProduct.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\GuestController::showProduct
 * @see app/Http/Controllers/GuestController.php:67
 * @route '/product/{slug}'
 */
    const showProductForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: showProduct.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\GuestController::showProduct
 * @see app/Http/Controllers/GuestController.php:67
 * @route '/product/{slug}'
 */
        showProductForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: showProduct.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\GuestController::showProduct
 * @see app/Http/Controllers/GuestController.php:67
 * @route '/product/{slug}'
 */
        showProductForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: showProduct.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    showProduct.form = showProductForm
const GuestController = { index, categories, categoryProducts, showProduct }

export default GuestController