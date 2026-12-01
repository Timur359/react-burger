import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useParams } from 'react-router-dom';

import { IngredientDetails } from '@components/ingredient-details/ingredient-details';
import { useAppSelector } from '@services/hooks';

import styles from './ingredient-details-page.module.css';

export const IngredientDetailsPage = (): React.JSX.Element => {
  const { id } = useParams<{ id: string }>();
  const { items, isLoading } = useAppSelector((state) => state.ingredients);
  const ingredient = items.find((item) => item._id === id);

  if (isLoading) {
    return (
      <div className={styles.wrapper}>
        <Preloader />
      </div>
    );
  }

  if (!ingredient) {
    return (
      <div className={styles.wrapper}>
        <p className="text text_type_main-medium">Ингредиент не найден</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <h1 className="text text_type_main-large mb-5">Детали ингредиента</h1>
      <IngredientDetails ingredient={ingredient} />
    </div>
  );
};
