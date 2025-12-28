import Title from '@/components/Title';
import React from 'react';

const TutorialsPage = async({params}) => {
    // const {technology, topic, page_no, subject} = await params
    const {slug} = await params
    // console.log(result)
    const [technology, topic,, page_no, subject] = slug || []
    return (
        <div>
            <h2>Tutorials Page</h2>
            <Title>{technology}</Title>
            <h2>topic {topic}</h2>
            <div className='flex justify-between'>
                <h2>{subject}</h2>
                <p>page: {page_no}</p>
            </div>
        </div>
    );
};

export default TutorialsPage;<h2>Tutorials page</h2>