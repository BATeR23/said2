import React, { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { switchTab } from '../../services/actions/cart';
import styles from './tab.module.css';

export const Tab = ({ text, active, onClick: handleClick, value }) => {
    const dispatch = useDispatch();

    const switchTabHandler = useCallback(() => {
        if (typeof handleClick === 'function') {
            handleClick(value);
        } else {
            dispatch(switchTab());
        }
    }, [dispatch, handleClick, value]);

    const className = `${styles.tab} ${active ? styles.tab_type_current : ''}`;
    return (
        <div className={`${className}`} onClick={switchTabHandler}>
            {text}
        </div>
    );
};
