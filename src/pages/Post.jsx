import { useParams, Link } from 'react-router-dom';

export default function Post() {
    const {id} = useParams();


    return (
        <div>
            <h2>Вы открыли пост № {id}</h2>
            <Link to="/posts">← Назад к списку постов</Link>
        </div>
    );
}

