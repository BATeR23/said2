import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import styles from './products-container.module.css';
import { Product } from './product';
import { Input } from '../../ui/input/input';
import { MainButton } from '../../ui/main-button/main-button';
import { PromoButton } from '../../ui/promo-button/promo-button';
import { Loader } from '../../ui/loader/loader';
import { useSelector, useDispatch } from 'react-redux';
import { getItems, applyPromo } from '../../services/actions/cart';

export const ProductsContainer = () => {
    const dispatch = useDispatch();

    const {
        items,
        promoCode,
        promoDiscount,
        promoRequest,
        promoFailed,
        itemsRequest
    } = useSelector(state => state.cart);

    const inputRef = useRef(null);

    useEffect(() => {
        dispatch(getItems());
    }, [dispatch]);

    const applyPromoCode = useCallback(() => {
        const inputValue = inputRef.current.value;
        if (inputValue.trim()) {
            dispatch(applyPromo(inputValue));
        }
    }, [dispatch]);

    const content = useMemo(() => {
        return itemsRequest ? (
            <Loader size="large" />
        ) : (
            items.map((item, index) => {
                return <Product key={item.id || index} {...item} />;
            })
        );
    }, [itemsRequest, items]);

    const promoCodeStatus = useMemo(() => {
        if (promoFailed) {
            return (
                <p className={styles.text}>
                    Произошла ошибка! Проверьте корректность введенного промокода
                </p>
            );
        }

        if (promoRequest) {
            return '';
        }

        if (promoCode) {
            return <p className={styles.text}>Промокод успешно применён!</p>;
        }

        return '';
    }, [promoRequest, promoCode, promoFailed]);

    return (
        <div className={`${styles.container}`}>
            {content}
            <div className={styles.promo}>
                <div className={styles.inputWithBtn}>
                    <Input
                        type="text"
                        placeholder="Введите промокод"
                        extraClass={styles.input}
                        inputWithBtn={true}
                        inputRef={inputRef}
                    />
                    <MainButton
                        type="button"
                        extraClass={styles.promo_button}
                        inputButton={true}
                        onClick={applyPromoCode}
                        disabled={promoRequest}
                    >
                        {promoRequest ? <Loader size="small" inverse={true} /> : 'Применить'}
                    </MainButton>
                </div>

                {!promoCode && !promoDiscount && (
                    <PromoButton extraClass={styles.promocode} />
                )}

                {promoCode && (
                    <PromoButton extraClass={styles.promocode}>
                        {promoCode}
                    </PromoButton>
                )}
            </div>
            {promoCodeStatus}
        </div>
    );
};