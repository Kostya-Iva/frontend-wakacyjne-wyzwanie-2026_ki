import { useState } from 'react';

interface Technology {
  id: string; // np. UUID lub unikalny hash
  name: string;
}

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: Technology[];
}

export const ProjectCard = ({title, description, technologies}: ProjectCardProps)=> 
{
    const [status, setStatus] = useState('W trakcie');

    const toggleStatus = () => {
    if (status === 'W trakcie') {
        setStatus('Ukończony');
    } else {
        setStatus('W trakcie');
    }
    };

    return (
        <div style={{ border: '1px solid #E6E6E6', borderRadius: '12px', padding: '24px', margin: '16px 0'}}>
            <h3 style ={{ fontSize: '1.5rem', fontWeight: 'bold'}}>{title}</h3>
            <p style = {{ color: '#1FCF2C', marginTop: '8px' }}>{description}</p>

            <h4> technologie: </h4>
            <ul>
                {technologies.map((tech) => ( 
                    <li key={tech.id}> 
                        {tech.name}
                    </li>   
                ))}    
            </ul>

            <p style={{ marginTop: '12px' }}>
                Status: <strong>{status}</strong>
            </p>

            <button onClick={toggleStatus} style={{ padding: '8px 16px', cursor: 'pointer' }}>
                Zmień status 🔄
            </button>
        </div>
    );
};

