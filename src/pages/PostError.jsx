import { useRouteError, Link } from 'react-router-dom';

export default function PostError() {
    const error = useRouteError();

    return (
        <div>
            <h2>Ошибка загрузки поста!</h2>
            <p>{error.message || 'Что-то пошло не так'}</p>
            <Link to="/posts">Вернуться к списку постов</Link>
        </div>
    );
}
