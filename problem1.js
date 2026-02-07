function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== 'number' || typeof discount !== 'number' || discount < 0 || discount > 100) {
        return 'Invalid'
    }
    let discountValue = (currentPrice * discount) / 100;
    let finalPrice = currentPrice - discountValue;
    return finalPrice.toFixed(3);
}


