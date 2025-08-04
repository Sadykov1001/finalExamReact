import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Api } from '../config/api'
import { useParams } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react';


import 'swiper/css';
import 'swiper/css/navigation';

import './styles.css';

import { Navigation } from 'swiper/modules';

const UserById = () => {
	const [data, setData] = useState({})
	const { id } = useParams()
	async function GetId() {
		try {
			const { data } = await axios.get(`${Api}/${id}`)
			setData(data.data)
		} catch (error) {
			console.log(error)
		}
	}

	useEffect(() => {
		GetId()
	}, [])

	async function handleChangeFile(e) {
		const formId = new FormData()
		formId.append("images",e.target.files[0])
		try {
			await axios.post(`${Api}/${id}/images`,formId)
		} catch (error) {
			
		}
	}

	return (
		<div>
			<input type="file" onChange={(e) => {handleChangeFile(e)}} name="" id="" />
			<p>Name: {data?.name}</p>
			<p>Description:{data?.description}</p>
		
			<Swiper navigation={true} modules={[Navigation]} className="mySwiper">
						<div className='w-[200px] flex gap-[10px]'>
				{data?.images?.map((e,i) => {
					return <SwiperSlide>
					 <img   src={`https://to-dos-api.softclub.tj/images/${e.imageName}`} alt={data.name}  style={{ objectFit: "cover", width:"200px" }} />
				</SwiperSlide>
				})}
			</div>	

					
      </Swiper>
		</div> 
	)
}

export default UserById
