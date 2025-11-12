// Глобальная переменная для корзины
let cart = [];

// Основной класс приложения
class FastFoodApp {
    constructor() {
        this.init();
    }

    init() {
        console.log('🚀 Инициализация FastFood App');
        this.loadCartFromSession();
        this.setupNavigation();
        this.updateCartUI();
        this.setupGreeting();
        this.setupCountdown();
        this.setupBanners();
        
        // Инициализация специфичных для страниц функций
        if (this.isMenuPage()) {
            this.initMenuPage();
        }
        if (this.isCartPage()) {
            this.initCartPage();
        }
        
        // Инициализация PWA (после загрузки всего остального)
        setTimeout(() => {
            this.setupPWA();
        }, 1000);
        
        console.log('📦 Корзина после инициализации:', cart);
    }

    isMenuPage() {
        return window.location.pathname.includes('menu.html') || 
               window.location.href.includes('menu.html');
    }

    isCartPage() {
        return window.location.pathname.includes('cart.html') || 
               window.location.href.includes('cart.html');
    }

    loadCartFromSession() {
        try {
            const savedCart = sessionStorage.getItem('fastfood-cart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
                console.log('📥 Корзина загружена из sessionStorage:', cart);
            }
        } catch (error) {
            console.error('❌ Ошибка загрузки корзины:', error);
            cart = [];
        }
    }

    saveCartToSession() {
        try {
            sessionStorage.setItem('fastfood-cart', JSON.stringify(cart));
            console.log('💾 Корзина сохранена:', cart);
        } catch (error) {
            console.error('❌ Ошибка сохранения корзины:', error);
        }
    }

    setupNavigation() {
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
            
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                });
            });
        }
    }

    updateCartUI() {
        this.updateCartCount();
        this.updateClearCartButton();
        
        if (this.isCartPage()) {
            this.displayCartItems();
            this.setupCartBanner();
        }
    }

    updateCartCount() {
        const cartCounts = document.querySelectorAll('.cart-count');
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        
        console.log('🔄 Обновление счетчика корзины:', totalItems);
        
        cartCounts.forEach(count => {
            count.textContent = totalItems;
            if (totalItems > 0) {
                count.style.display = 'inline-block';
                count.style.visibility = 'visible';
            } else {
                count.style.display = 'none';
                count.style.visibility = 'hidden';
            }
        });
    }

    updateClearCartButton() {
        const clearBtn = document.getElementById('clearCartBtn');
        if (clearBtn) {
            if (cart.length > 0) {
                clearBtn.style.display = 'block';
                clearBtn.style.visibility = 'visible';
            } else {
                clearBtn.style.display = 'none';
                clearBtn.style.visibility = 'hidden';
            }
        }
    }

    setupGreeting() {
        const greetingElement = document.querySelector('.greeting');
        if (!greetingElement) return;
        
        const hour = new Date().getHours();
        let greeting = '';
        
        if (hour >= 5 && hour < 12) greeting = 'Доброе утро! Начните день с вкусного завтрака 🍳';
        else if (hour >= 12 && hour < 17) greeting = 'Добрый день! Время для сытного обеда 🍔';
        else if (hour >= 17 && hour < 23) greeting = 'Добрый вечер! Идеальное время для ужина 🌯';
        else greeting = 'Доброй ночи! Работаем круглосуточно 🌙';
        
        greetingElement.textContent = greeting;
    }

    setupCountdown() {
        const countdownElement = document.querySelector('.countdown');
        if (!countdownElement) return;
        
        const updateTimer = () => {
            const now = new Date();
            
            // Устанавливаем время окончания на сегодня в 00:00 (полночь)
            const endOfDay = new Date();
            endOfDay.setHours(24, 0, 0, 0); // 00:00 следующего дня
            
            const difference = endOfDay - now;
            
            if (difference <= 0) {
                countdownElement.textContent = '00:00:00';
                return;
            }
            
            const hours = Math.floor(difference / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);
            
            countdownElement.textContent = 
                `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        };
        
        updateTimer();
        setInterval(updateTimer, 1000);
    }

    // Функции для банеров
    setupBanners() {
        if (this.isCartPage()) {
            this.setupCartBanner();
        }
        if (this.isMenuPage()) {
            this.setupMenuBanners();
        }
    }

    setupCartBanner() {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const deliveryMessage = document.getElementById('deliveryMessage');
        
        if (deliveryMessage) {
            if (total >= 500) {
                deliveryMessage.innerHTML = '🎉 <strong>Поздравляем! Доставка бесплатная</strong>';
            } else {
                const needed = 500 - total;
                deliveryMessage.textContent = `Добавьте товаров ещё на ${needed}₽ для бесплатной доставки`;
            }
        }
    }

setupMenuBanners() {
    window.scrollToNewBurger = () => {
        console.log('🎯 Улучшенный скролл к Дабл Бургеру');
        
        // 1. Активируем фильтр бургеров
        const filters = document.querySelectorAll('.filter');
        filters.forEach(filter => {
            if (filter.textContent.trim().toLowerCase() === 'бургеры') {
                filter.click();
            }
        });

        // 2. Даем время на применение фильтра
        setTimeout(() => {
            // Ищем все видимые бургеры после фильтрации
            const visibleBurgers = Array.from(document.querySelectorAll('.menu-item'))
                .filter(item => item.style.display !== 'none');
            
            console.log('🍔 Видимые бургеры:', visibleBurgers.length);
            
            // Ищем Дабл Бургер среди видимых
            const doubleBurger = visibleBurgers.find(item => {
                const name = item.querySelector('h3')?.textContent;
                return name && name.toLowerCase().includes('дабл');
            });

            if (doubleBurger) {
                // Вычисляем позицию для скролла
                const elementPosition = doubleBurger.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - 100; // Отступ сверху
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Подсветка
                this.highlightNewBurger();
                
            } else {
                console.log('⚠️ Дабл Бургер не найден, скроллим к меню');
                document.querySelector('.menu-section')?.scrollIntoView({ behavior: 'smooth' });
            }
        }, 600);
    };
}

// Простая функция без фильтрации
window.scrollToDoubleBurger = function() {
    console.log('🚀 Простой скролл к Дабл Бургеру');
    
    // Создаем якорь если его нет
    let target = document.getElementById('double-burger');
    
    if (!target) {
        // Ищем по тексту
        const items = document.querySelectorAll('.menu-item');
        for (let item of items) {
            const title = item.querySelector('h3');
            if (title && (title.textContent.includes('Дабл') || title.textContent.includes('Двойной'))) {
                target = item;
                // Создаем якорь для будущих кликов
                target.id = 'double-burger';
                break;
            }
        }
    }
    
    if (target) {
        // Простой скролл
        target.scrollIntoView({ 
            behavior: 'smooth',
            block: 'center'
        });
        
        // Подсветка
        target.style.boxShadow = '0 0 0 3px #e74c3c';
        setTimeout(() => {
            target.style.boxShadow = '';
        }, 3000);
        
    } else {
        // Запасной вариант - скролл к началу меню
        document.querySelector('.menu-grid').scrollIntoView({ behavior: 'smooth' });
    }
};
   highlightNewBurger() {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        const itemName = item.querySelector('h3')?.textContent;
        if (itemName && itemName.includes('Дабл Бургер')) {
            // Удаляем старую подсветку
            item.classList.remove('highlighted-item');
            
            // Добавляем новую с задержкой для анимации
            setTimeout(() => {
                item.classList.add('highlighted-item');
                
                // Убираем подсветку через 4 секунды
                setTimeout(() => {
                    item.classList.remove('highlighted-item');
                }, 4000);
            }, 300);
        }
    });
}

    initMenuPage() {
        console.log('🍔 Инициализация страницы меню');
        this.setupFilters();
        this.setupAddToCartButtons();
        this.setupCategoryLinks();
    }

    setupCategoryLinks() {
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        
        if (category) {
            setTimeout(() => {
                const filters = document.querySelectorAll('.filter');
                filters.forEach(filter => {
                    if (filter.textContent.trim().toLowerCase() === category) {
                        filter.click();
                    }
                });
            }, 100);
        }
    }

    setupFilters() {
        const filters = document.querySelectorAll('.filter');
        const menuItems = document.querySelectorAll('.menu-item');
        
        this.setupMenuCategories();
        
        filters.forEach(filter => {
            filter.addEventListener('click', () => {
                filters.forEach(f => f.classList.remove('active'));
                filter.classList.add('active');
                
                const category = filter.textContent.trim().toLowerCase();
                
                menuItems.forEach(item => {
                    if (category === 'все') {
                        item.style.display = 'flex';
                    } else {
                        const itemCategory = item.getAttribute('data-category');
                        item.style.display = itemCategory === category ? 'flex' : 'none';
                    }
                });
            });
        });
    }

    setupMenuCategories() {
        const menuItems = document.querySelectorAll('.menu-item');
        
        menuItems.forEach(item => {
            const itemName = item.querySelector('h3').textContent.toLowerCase();
            
            if (itemName.includes('комбо')) {
                item.setAttribute('data-category', 'комбо');
            } else if (itemName.includes('бургер') && !itemName.includes('комбо')) {
                item.setAttribute('data-category', 'бургеры');
            } else if (itemName.includes('шаурма') && !itemName.includes('комбо')) {
                item.setAttribute('data-category', 'шаурма');
            } else if (itemName.includes('картошка') || itemName.includes('картофель') || itemName.includes('фри') || itemName.includes('деревенски') || 
                       itemName.includes('наггетс') || itemName.includes('сырные') || itemName.includes('палочк') || itemName.includes('луковые') || itemName.includes('кольца')) {
                item.setAttribute('data-category', 'картофель и снеки');
            } else if (itemName.includes('мороженое') || itemName.includes('пломбир')) {
                item.setAttribute('data-category', 'мороженое');
            } else if (itemName.includes('кола') || itemName.includes('фанта') || 
                       itemName.includes('спрайт') || itemName.includes('сок') || 
                       itemName.includes('вода') || itemName.includes('напиток')) {
                item.setAttribute('data-category', 'напитки');
            }
        });
    }

    setupAddToCartButtons() {
        console.log('🛒 Настройка кнопок добавления в корзину');
        
        // Удаляем старые обработчики и добавляем новые
        document.querySelectorAll('.add-btn').forEach(button => {
            const newButton = button.cloneNode(true);
            button.parentNode.replaceChild(newButton, button);
        });

        // Добавляем новые обработчики
        document.querySelectorAll('.add-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                console.log('🎯 Клик по кнопке добавления');
                this.addItemToCart(button);
            });
        });
    }

    addItemToCart(button) {
        console.log('🎯 Начало добавления в корзину');
        
        const menuItem = button.closest('.menu-item');
        if (!menuItem) {
            console.error('❌ Не найден родительский элемент меню');
            return;
        }

        const name = menuItem.querySelector('h3').textContent;
        console.log('📝 Название товара:', name);

        // Для бургеров - нет выбора размера, берем фиксированную цену
        const priceElement = menuItem.querySelector('.price');
        let price, sizeLabel;

        if (priceElement) {
            // Если есть фиксированная цена (бургеры)
            price = parseInt(priceElement.textContent.replace(/\D/g, ''));
            sizeLabel = 'Стандартный';
        } else {
            // Если есть выбор размера (комбо, напитки и т.д.)
            const selectedSizeInput = menuItem.querySelector('.size-option input[type="radio"]:checked');
            
            if (!selectedSizeInput) {
                console.error('❌ Не выбран размер');
                this.showNotification('⚠️ Пожалуйста, выберите размер');
                return;
            }

            const sizeOption = selectedSizeInput.closest('.size-option');
            sizeLabel = sizeOption.querySelector('.size-label').textContent;
            const priceText = sizeOption.querySelector('.size-price').textContent;
            price = parseInt(priceText.replace(/\D/g, ''));
        }

        const image = menuItem.querySelector('img')?.src || '';

        console.log('📦 Данные товара:', { name, sizeLabel, price, image });

        const item = {
            id: Date.now() + Math.random(),
            name: name,
            size: sizeLabel,
            price: price,
            image: image,
            quantity: 1
        };

        console.log('➕ Добавление товара в корзину:', item);

        // Проверяем текущую корзину
        console.log('🛒 Корзина до добавления:', cart);

        // Добавляем в корзину
        const existingIndex = cart.findIndex(cartItem => 
            cartItem.name === item.name && cartItem.size === item.size
        );

        if (existingIndex !== -1) {
            cart[existingIndex].quantity += 1;
            console.log('🔄 Увеличено количество существующего товара');
        } else {
            cart.push(item);
            console.log('✅ Добавлен новый товар');
        }

        console.log('🛒 Корзина после добавления:', cart);

        this.saveCartToSession();
        this.updateCartUI();
        this.showAddToCartAnimation(button);
        this.showNotification(`✅ ${item.name} добавлен в корзину!`);
    }

    showAddToCartAnimation(button) {
        const originalText = button.textContent;
        button.textContent = '✅ Добавлено!';
        button.style.background = '#27ae60';
        button.disabled = true;

        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            button.disabled = false;
        }, 1500);
    }

    showNotification(message) {
        // Удаляем предыдущие уведомления
        document.querySelectorAll('.fastfood-notification').forEach(el => el.remove());

        const notification = document.createElement('div');
        notification.className = 'fastfood-notification';
        notification.innerHTML = `
            <div style="
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%);
                background: #27ae60;
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.3);
                font-weight: bold;
                font-size: 16px;
                text-align: center;
                z-index: 10000;
                animation: notificationSlide 0.3s ease-out;
            ">${message}</div>
        `;

        // Добавляем CSS анимацию
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes notificationSlide {
                    from {
                        transform: translateX(-50%) translateY(-100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(-50%) translateY(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Автоматическое закрытие через 2 секунды
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 2000);
    }

    initCartPage() {
        console.log('🛒 Инициализация страницы корзины');
        this.displayCartItems();
        this.setupOrderForm();
        this.setupClearCartButton();
    }

    setupClearCartButton() {
        const clearBtn = document.getElementById('clearCartBtn');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                if (cart.length === 0) {
                    this.showNotification('ℹ️ Корзина уже пуста');
                    return;
                }

                if (confirm('❓ Вы уверены, что хотите очистить корзину?')) {
                    cart = [];
                    this.saveCartToSession();
                    this.updateCartUI();
                    this.showNotification('🗑️ Корзина очищена');
                }
            });
        }
    }

    displayCartItems() {
        const cartItemsContainer = document.querySelector('.cart-items');
        const emptyCart = document.querySelector('.empty-cart');
        
        if (!cartItemsContainer) return;

        console.log('📋 Отображение корзины, элементов:', cart.length);

        if (cart.length === 0) {
            if (emptyCart) emptyCart.style.display = 'block';
            cartItemsContainer.innerHTML = '';
            return;
        }

        if (emptyCart) emptyCart.style.display = 'none';

        let cartHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            cartHTML += `
                <div class="cart-item">
                    <div class="cart-item-image">
                        ${item.image ? 
                            `<img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'">` :
                            `<div class="no-image">Нет фото</div>`
                        }
                    </div>
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>Размер: ${item.size}</p>
                        <p class="item-price">${item.price} ₽ × ${item.quantity} = ${itemTotal} ₽</p>
                    </div>
                    <div class="cart-item-controls">
                        <button onclick="app.updateCartItemQuantity(${index}, -1)" class="quantity-btn minus">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button onclick="app.updateCartItemQuantity(${index}, 1)" class="quantity-btn plus">+</button>
                        <button onclick="app.removeCartItem(${index})" class="remove-btn">×</button>
                    </div>
                </div>
            `;
        });

        cartHTML += `
            <div class="cart-total">
                <h3>Итого: ${total} ₽</h3>
            </div>
        `;

        cartItemsContainer.innerHTML = cartHTML;
    }

    updateCartItemQuantity(index, change) {
        if (cart[index]) {
            cart[index].quantity += change;
            
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
            
            this.saveCartToSession();
            this.updateCartUI();
        }
    }

    removeCartItem(index) {
        if (cart[index]) {
            const itemName = cart[index].name;
            cart.splice(index, 1);
            this.saveCartToSession();
            this.updateCartUI();
            this.showNotification(`🗑️ ${itemName} удален из корзины`);
        }
    }

    setupOrderForm() {
        const orderForm = document.querySelector('.order-form');
        
        if (orderForm) {
            orderForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                if (cart.length === 0) {
                    alert('⚠️ Добавьте товары в корзину перед оформлением заказа');
                    return;
                }
                
                const name = orderForm.querySelector('input[type="text"]')?.value;
                const phone = orderForm.querySelector('input[type="tel"]')?.value;
                const address = orderForm.querySelector('textarea')?.value;
                
                if (!name || !phone || !address) {
                    alert('⚠️ Пожалуйста, заполните все обязательные поля');
                    return;
                }

                const order = {
                    name: name,
                    phone: phone,
                    address: address,
                    items: [...cart],
                    total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
                    timestamp: new Date().toLocaleString()
                };
                
                console.log('📦 Заказ оформлен:', order);
                this.showOrderSuccess();
                
                cart = [];
                this.saveCartToSession();
                this.updateCartUI();
                orderForm.reset();
            });
        }
    }

    showOrderSuccess() {
        const modal = document.createElement('div');
        modal.className = 'order-success-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-icon">🎉</div>
                <h3>Заказ успешно оформлен!</h3>
                <p>Спасибо за ваш заказ! Мы свяжемся с вами в ближайшее время для подтверждения.</p>
                <button onclick="this.closest('.order-success-modal').remove()" class="modal-btn">Понятно</button>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    // PWA функции
    setupPWA() {
        // Регистрируем Service Worker
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/service-worker.js')
                .then((registration) => {
                    console.log('✅ Service Worker зарегистрирован:', registration);
                })
                .catch((error) => {
                    console.log('❌ Ошибка Service Worker:', error);
                });
        }

        // Предлагаем установку приложения
        let deferredPrompt;
        
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            this.showInstallPrompt();
        });

        // Проверяем, установлено ли приложение
        if (window.matchMedia('(display-mode: standalone)').matches) {
            console.log('📱 Запущено как приложение');
            this.setupAppFeatures();
        }
    }

    showInstallPrompt() {
        // Показываем кнопку установки только если приложение еще не установлено
        if (window.matchMedia('(display-mode: standalone)').matches) {
            return;
        }

        const installBtn = document.createElement('button');
        installBtn.className = 'install-prompt-btn';
        installBtn.innerHTML = '📱 Установить приложение';
        installBtn.addEventListener('click', () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('✅ Пользователь установил приложение');
                    }
                    installBtn.remove();
                });
            }
        });

        document.body.appendChild(installBtn);
        
        // Автоматически скрываем через 10 секунд
        setTimeout(() => {
            if (installBtn.parentElement) {
                installBtn.remove();
            }
        }, 10000);
    }

    setupAppFeatures() {
        console.log('🚀 Настройка функций приложения');
        // Здесь можно добавить специфичные для приложения функции
    }
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM полностью загружен');
    window.app = new FastFoodApp();
});

// Аварийная инициализация если DOM уже загружен
if (document.readyState === 'interactive' || document.readyState === 'complete') {
    console.log('⚡ Быстрая инициализация (DOM уже готов)');
    window.app = new FastFoodApp();
}