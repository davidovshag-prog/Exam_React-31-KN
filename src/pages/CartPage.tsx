
import {useDispatch, useSelector} from "react-redux";
import type {RootState, AppDispatch} from "../store/store.ts";
import {
    addProduct,
    increaseQuantity,
    decreaseQuantity,
    removeProduct,
    type IProduct
} from "../store/cartSlice.ts";

// Список доступних товарів
const products: IProduct[] = [
    {id: 1, name: "Мишка", price: 500},
    {id: 2, name: "Клавіатура", price: 1200},
    {id: 3, name: "Навушники", price: 1500}
];

const CartPage = () => {

    // Отримуємо стан кошика
    const cart = useSelector((state: RootState) => state.cart);

    // Відправлення дій у Redux
    const dispatch = useDispatch<AppDispatch>();

    // Підрахунок загальної суми
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-4xl mx-auto">

                <h1 className="text-3xl font-bold mb-6">
                    Магазин товарів
                </h1>

                {/* Список товарів */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {products.map(product => (
                        <div key={product.id}
                             className="bg-white p-4 rounded-xl shadow">

                            <h2 className="text-xl font-bold">
                                {product.name}
                            </h2>

                            <p className="my-3">
                                {product.price} грн
                            </p>

                            <button
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700"
                                onClick={() => dispatch(addProduct(product))}
                            >
                                Додати до кошика
                            </button>

                        </div>
                    ))}
                </div>

                <h2 className="text-2xl font-bold mt-8 mb-4">
                    Кошик
                </h2>

                {/* Перевірка на порожній кошик */}
                {cart.length === 0 && (
                    <p className="text-gray-500">
                        Кошик порожній
                    </p>
                )}

                {/* Товари у кошику */}
                {cart.map(item => (
                    <div key={item.id}
                         className="bg-white p-4 rounded-xl shadow mb-3">

                        <h3 className="text-xl font-bold">
                            {item.name}
                        </h3>

                        <p className="my-2">
                            Ціна: {item.price} грн
                        </p>

                        <div className="flex items-center gap-3">

                            {/* Зменшення кількості */}
                            <button
                                disabled={item.quantity === 1}
                                className="bg-gray-200 px-3 py-1 rounded cursor-pointer disabled:opacity-40"
                                onClick={() => dispatch(decreaseQuantity(item.id))}
                            >
                                -
                            </button>

                            <span>{item.quantity}</span>

                            {/* Збільшення кількості */}
                            <button
                                className="bg-gray-200 px-3 py-1 rounded cursor-pointer"
                                onClick={() => dispatch(increaseQuantity(item.id))}
                            >
                                +
                            </button>

                            {/* Видалення товару */}
                            <button
                                className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer"
                                onClick={() => dispatch(removeProduct(item.id))}
                            >
                                Видалити
                            </button>

                        </div>

                        <p className="mt-3 font-medium">
                            Сума: {item.price * item.quantity} грн
                        </p>

                    </div>
                ))}

                {/* Загальна вартість кошика */}
                <div className="bg-white p-4 rounded-xl shadow mt-5">
                    <h2 className="text-2xl font-bold text-green-600">
                        Загальна сума: {total} грн
                    </h2>
                </div>

            </div>
        </div>
    );
};

export default CartPage;
