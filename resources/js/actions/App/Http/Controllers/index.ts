import GuestController from './GuestController'
import ProductController from './ProductController'
import Settings from './Settings'
import CategoryController from './CategoryController'
const Controllers = {
    GuestController: Object.assign(GuestController, GuestController),
ProductController: Object.assign(ProductController, ProductController),
Settings: Object.assign(Settings, Settings),
CategoryController: Object.assign(CategoryController, CategoryController),
}

export default Controllers