import {useNavigate} from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    const goToPosts =() => {
        navigate('/posts');
    };

    return (
        <div>
            <h1>Main</h1>
            <button onClick={goToPosts}>
                Go to posts
            </button>
        </div>
    );
}