import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout/Layout'
import Card1 from './Pages/Card1'
import useDarkSide from './config/useDarkMode'
import { useEffect } from 'react'
import { initAOS } from './aos'
import UserById from './Pages/UserById'



const App = () => {
	const [theme, toggleTheme] = useDarkSide()
	useEffect(() => {
		initAOS()
	}, [])

	const router = createBrowserRouter([
		{
			path: '/',
			element: <Layout />,
			children: [
				{ index: true, element: <Card1 /> },
				{path:"user/:id", element: <UserById />}
			],
		},
	])

	return <RouterProvider router={router} />
}

export default App
