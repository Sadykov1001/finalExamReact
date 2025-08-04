import { Button, Modal } from 'antd'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Api } from '../config/api'
import { Link } from 'react-router-dom'

const Card1 = () => {
	const [data, setData] = useState()
	const [file, setFile] = useState(null)
	const [isModalOpenEdit, setIsModalOpenEdit] = useState(false)

	async function GetData() {
		try {
			const { data } = await axios.get(Api)
			setData(data.data)
		} catch (error) {
			console.log(error)
		}
	}

	useEffect(() => {
		GetData()
	}, [])

	async function StData(id) {
		try {
			await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
			GetData()
		} catch (error) {}
	}

	async function DelData(id) {
		try {
			await axios.delete(`${Api}?id=${id}`)
			GetData()
		} catch (error) {
			console.log(error)
		}
	}

	const handleChangeFile = e => {
		setFile(e.target.files[0])
	}

	//add<<
	const [isModalOpen, setIsModalOpen] = useState(false)
	const showModal = () => {
		setIsModalOpen(true)
	}
	const handleOk = () => {
		setIsModalOpen(false)
	}
	const handleCancel = () => {
		setIsModalOpen(false)
	}

	const { register, handleSubmit, reset } = useForm()
	const {
		register: registerEdit,
		handleSubmit: handleSubmitEdit,
		reset: resetEdit,
	} = useForm()

	async function editData(formdata) {
		let editObj = {
			name: formdata.name,
			description: formdata.description,
			id: formdata.id,
		}
		try {
			await axios.put(Api, editObj)
			GetData()
			setIsModalOpenEdit(false)
		} catch (error) {
			console.log(error)
		}
	}

	async function AddUser(el) {
		const fd = new FormData()
		fd.append('Name', el.Name)
		fd.append('Description', el.Description)
		fd.append('Images', file)
		try {
			await axios.post(Api, fd)
			GetData()
			reset()
			setIsModalOpen(false)
		} catch (error) {
			console.log(error)
		}
	}

	return (
		<div>
			<Button type='primary' onClick={showModal}>
				Add User
			</Button>
			<Modal
				title='Basic Modal'
				closable={{ 'aria-label': 'Custom Close Button' }}
				open={isModalOpen}
				onOk={handleOk}
				onCancel={handleCancel}
				footer={null}
			>
				<form onSubmit={handleSubmit(AddUser)}>
					<input
						type='text'
						placeholder='Name'
						{...register('Name', { required: true })}
					/>
					<input
						type='text'
						placeholder='Description'
						{...register('Description', { required: true })}
					/>
					<input type='file' onChange={handleChangeFile} />
					<button className='text-sky-500' type='submit'>
						Submit{' '}
					</button>
				</form>
			</Modal>
			<div className='flex gap-[50px] flex-wrap  w-[60%] m-auto'>
				{data &&
					data.map((e, i) => {
						return (
							<div
								key={i}
								 data-aos="zoom-in"
								className=' border-[2px] dark:border-white border-black py-[10px] rounded-2xl px-[50px]'
							>
								<img
									src={`https://to-dos-api.softclub.tj/images/${e.images[0]?.imageName}`}
									alt={e.name}
									className='w-[300px] rounded-2xl '
								/>
								<p>ID:{e.id}</p>
								<p>Name:{e.name}</p>
								<p>Desccription:{e.description}</p>
								<div>
									<button onClick={() => DelData(e.id)}>🗑️</button>
									<button
										onClick={() => {
											resetEdit({
												name: e.name,
												description: e.description,
												id: e.id,
											})
											setIsModalOpenEdit(true)
										}}
									>
										✒️
									</button>

									<button onClick={() => StData(e.id)}>
										{e.isCompleted ? 'Active' : 'Inactive'}
									</button>
									<Link to={`user/${e.id}`}>
										<button>ℹ️</button>
									</Link>
								</div>
								<Modal
									open={isModalOpenEdit}
									onCancel={() => setIsModalOpenEdit(false)}
									closable={{ 'aria-label': 'Custom Close Button' }}
									footer={null}
								>
									<form onSubmit={handleSubmitEdit(editData)}>
										<input
											type='text'
											placeholder='Name'
											{...registerEdit('name', { required: true })}
										/>
										<input
											type='text'
											placeholder='Description'
											{...registerEdit('description', { required: true })}
										/>
										<input type='hidden' {...registerEdit('id')} />
										<button type='submit'>Submit</button>
									</form>
								</Modal>
							</div>
						)
					})}
			</div>
		</div>
	)
}

export default Card1
