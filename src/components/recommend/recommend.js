import React, { useMemo, useEffect } from 'react';
import styles from './recommend.module.css';
import { Title } from '../../ui/title/title';
import { RecommendItem } from './recommend-item';
import { useSelector, useDispatch } from 'react-redux';
import { Loader } from '../../ui/loader/loader';
import { getRecommendedItems } from '../../services/actions/cart';

export const Recommend = ({ extraClass }) => {
    const dispatch = useDispatch();
    const { recommendedItems, recommendedItemsRequest } = useSelector(state => state.cart);

    useEffect(() => {
        dispatch(getRecommendedItems());
    }, [dispatch]);

    const content = useMemo(() => {
        if (recommendedItemsRequest) {
            return <Loader size="large" />;
        }

        if (recommendedItems && recommendedItems.length > 0) {
            return recommendedItems.map((item, index) => (
                <RecommendItem
                    key={item.id || index}
                    src={item.src}
                    price={item.price}
                    text={item.text}
                />
            ));
        }

        return null;
    }, [recommendedItemsRequest, recommendedItems]);

    return (
        <section className={`${styles.container} ${extraClass}`}>
            <Title
                text="Обычно с этим покупают"
                amount={(recommendedItems && recommendedItems.length) || ''}
            />
            <div className={styles.items}>{content}</div>
        </section>
    );
};