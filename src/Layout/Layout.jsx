import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import { Button, Switch } from 'antd'
import useDarkSide from '../config/useDarkMode'

const Layout = () => {
	const [theme, toggleTheme] = useDarkSide()

	return (
		<div
			style={{
				backgroundColor: theme == 'light' ? 'black' : 'white',
				color: theme == 'light' ? 'white' : 'black',
			}}
		>
			<Switch defaultChecked onChange={toggleTheme} />
			<div>
				<Link to={'/'}></Link>
				<Outlet />
			</div>
		</div>
	)
}

export default Layout
