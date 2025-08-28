import React from 'react';
import {  motion } from 'framer-motion';
import Coffee1 from "../../assets/coffee/coffee1.png";
import Coffee3 from "../../assets/coffee/coffee3.png" ;

const servicesData =[
    {
        id: 1,
        image: Coffee1,
        title:"black coffee",
        subtitle:"lorem ipsum dolor sit amet, constectour adipiscing elit.",
    },

    {
        id: 2,
        image: Coffee3,
        title:"hot coffee",
        subtitle:"lorem ipsum dolor sit amet, constectour adipiscing elit.",
    },

    {
        id: 3,
        image: Coffee1,
        title:"cold coffee",
        subtitle:"lorem ipsum dolor sit amet, constectour adipiscing elit.",
    },
];

const cardVariants ={
    hidden:{opacity:0 , y:20},
    visible:{
        opacity:1,
        y:0,
        transition:{
            type:"spring",
            stiffness:150,
            damping:10,
            ease:"easeInOut",
        },
    },
};

const containerVariants ={
    hidden:{opacity:1},
    visible:{
        opacity:1,
        transition:{
            delay:0.6,
            staggerChildren:0.4,
        },
    },

};

const Services = () => {
  return (
    <div className='container my-16 space-y-4'>
        {/* header section */}
        <div className='text-center max-w-lg mx-auto space-y-2'>
            <motion.h1 
            initial={{opacity:0, y:100}}
            whileInView={{ opacity:1, y:0}}
            transition={{
                type:"spring",
                stiffness:150,
                damping:10,
                delay:0.2,
            }}
            className='text-3xl font-bold text-lightGray'>
                fresh and <span className='text-primary'>tasty</span>
            </motion.h1>
            <motion.p
                        initial={{opacity:0, scale:0.5}}
                        whileInView={{ opacity:1, scale:1}}
                        transition={{
                            type:"spring",
                            stiffness:150,
                            damping:10,
                            delay:0.6,
                        }}

            className='text-sm opacity-50'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia excepturi facilis dolorem omnis voluptatem hic doloribus dicta tempore reiciendis harum aspernatur nemo quaerat quibusdam nesciunt ipsa, quidem facere quisquam magnam.</motion.p>
        </div>
        {/* card section */}
        <motion.div variants={containerVariants}
        // initial="hidden"
        whileInView={"visible"} 
        viewport={{amount:0.8}}
        className='grid grid-cols-1 sl:grid-cols-2 md:grid-cols-3 gap-8 '>
            {servicesData.map((service) => (
            <motion.div key={service} variants={cardVariants} 
            className='text-center p-4 space-y-6'>
                <img src={service.image} alt='' className='img-shadow2 max-w-[200px] mx-auto hover:scale-110 duration-300 cursor-pointer'/>
                <div className='space-y-2'>
                    <h1 className='text-2xl font-bold text-primary'>{service.title}</h1>
                    <h1 className='text-darkGray'>{service.subtitle}</h1>
                </div>
            </motion.div>
            ))}
        </motion.div>

    </div>
  );
};

export default Services


// import React from 'react';
// import { motion } from 'framer-motion';
// import Coffee1 from "../../assets/coffee/coffee1.png";
// import Coffee3 from "../../assets/coffee/coffee3.png";

// const servicesData = [
//     {
//         id: 1,
//         image: Coffee1,
//         title: "black coffee",
//         subtitle: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
//     },
//     {
//         id: 2,
//         image: Coffee3,
//         title: "hot coffee",
//         subtitle: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
//     },
//     {
//         id: 3,
//         image: Coffee1,
//         title: "cold coffee",
//         subtitle: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
//     },
// ];

// const cardVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//         opacity: 1,
//         y: 0,
//         transition: {
//             type: "spring",
//             stiffness: 150,
//             damping: 10,
//             ease: "easeInOut",
//         },
//     },
// };

// const containerVariants = {
//     hidden: { opacity: 1 },
//     visible: {
//         opacity: 1,
//         transition: {
//             delay: 0.6,
//             staggerChildren: 0.4,
//         },
//     },
// };

// const Services = () => {
//   return (
//     <div className='container my-16 space-y-4'>
//         {/* header section */}
//         <div className='text-center max-w-lg mx-auto space-y-2'>
//             <motion.h1 
//                 initial={{ opacity: 0, y: 100 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{
//                     type: "spring",
//                     stiffness: 150,
//                     damping: 10,
//                     delay: 0.2,
//                 }}
//                 className='text-3xl font-bold text-lightGray'
//             >
//                 fresh and <span className='text-primary'>tasty</span>
//             </motion.h1>
//             <motion.p
//                 initial={{ opacity: 0, scale: 0.5 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 transition={{
//                     type: "spring",
//                     stiffness: 150,
//                     damping: 10,
//                     delay: 0.6,
//                 }}
//                 className='text-sm opacity-50'
//             >
//                 Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia excepturi facilis dolorem omnis voluptatem hic doloribus dicta tempore reiciendis harum aspernatur nemo quaerat quibusdam nesciunt ipsa, quidem facere quisquam magnam.
//             </motion.p>
//         </div>
//         {/* card section */}
//         <motion.div 
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible" 
//             viewport={{ once: true, amount: 0.8 }}
//             className='grid grid-cols-1 sl:grid-cols-2 md:grid-cols-3 gap-8'
//         >
//             {servicesData.map((service) => (
//                 <motion.div 
//                     key={service.id} 
//                     variants={cardVariants} 
//                     className='text-center p-4 space-y-6'
//                 >
//                     <img 
//                         src={service.image} 
//                         alt={`${service.title} coffee`} 
//                         className='img-shadow2 mx-auto hover:scale-110 duration-300 cursor-pointer'
//                     />
//                     <div className='space-y-2'>
//                         <h1 className='text-2xl font-bold text-primary'>{service.title}</h1>
//                         <h1 className='text-darkGray'>{service.subtitle}</h1>
//                     </div>
//                 </motion.div>
//             ))}
//         </motion.div>
//     </div>
//   );
// };

// export default Services;
