import React from 'react'
import ServiceCard from './ServiceCard';
import {Col} from "reactstrap";
import weatherImg from '../assets/images/weather.png'
import guideImg from '../assets/images/guide.png'
import customizationImg from '../assets/images/customization.png'

const servicesData=[
    {
        imgUrl:weatherImg,
        title:"Weather Forecast",
        desc:"Get accurate and real-time weather updates for your trip.", 
    },
    {
        imgUrl:guideImg,
        title:"Expert Tour Guide",
        desc:"Our certified guides ensure a smooth and informative journey.", 
    },
    {
        imgUrl:customizationImg,
        title:"Customization",
        desc:"Tailor your travel itinerary according to your preferences.", 
    }
]

const ServiceList = () => {
  return (
    <>
        {
            servicesData.map((item,index)=>(
                <Col lg='3' mb='6' sm='12' className='mb-4' key={index}>
                    <ServiceCard item={item}/>
                </Col>
        ))}
    </>
)
}

export default ServiceList