import React from 'react'
import ServiceCard from './ServiceCard'
import {Col} from 'reactstrap'

import weatherImg from '../assets/images/weather.png'
import guideImg from '../assets/images/guide.png'
import customizationImg from '../assets/images/customization.png'

const servicesData = [
  {
    imgUrl:weatherImg,
    title: "Calculate Weather",
    desc: "To help you plan your trip effectively, we also offer a weather calculation feature. Simply enter your destination and travel dates, and we will provide you with the expected weather conditions.",
  },
  {
    imgUrl:guideImg,
    title: "Best Tour Guide",
    desc: "We are dedicated to providing you with the best travel experiences. Our team of expert tour guides is here to ensure that your journey is not only enjoyable but also enriching.",
  },
  {
  imgUrl:customizationImg,
  title: "Customizaion",
  desc: "Whether you're seeking an adventurous getaway, a relaxing retreat, or a cultural exploration, our team is dedicated to providing you with a personalized experience that exceeds your expectations.",
  },
]

const ServiceList = () => {
  return <>
  {
    servicesData.map((item,index)=>(
    <Col lg="3" md="6" sm="12" className="mb-4" key={index}>
      <ServiceCard item={item} />
    </Col>
    ))}
  </>
}

export default ServiceList
