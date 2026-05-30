import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './Home';
import Posts from './Posts';
import Post from './Post';
import PostError from './PostError';
import NotFound from './NotFound';

function App() {
    const router = createBrowserRouter([
        { path: '/',
        element: <Home />,
        errorElement: <NotFound />
        },
        { path: '/posts',
        element: <Posts />,
    },
        { path: 'posts/:id',
        element: <Post />,
        errorElement: <PostError />
        },
        { path: '*',
        errorElement: <NotFound />
        },
    ]);
    return <RouterProvider router={router}/>
}

export default App;