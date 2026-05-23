import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div>
            <h1>404</h1>
            <h2>Страница не найдена</h2>
            <p>Извините, такой страницы не существует</p>
            <Link to="/">Вернуться на главную</Link>
        </div>
    );
}