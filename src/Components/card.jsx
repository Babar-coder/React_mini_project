import React from 'react'
import {Bookmark} from 'lucide-react';


const card = (props) => {
  return (
  <div className="card">
      
      <div>
        
      <div className="top">
        <img src={props.brandLogo} alt="Error"/>
        
        <button>Save <Bookmark size={12}/>  </button>
      </div>
    
    <div className="center">
      <h3>{props.company} <span>{props.datePosted}</span></h3>
      <h2>{props.post}</h2>
    </div>

      </div>

    <div className='tag'>
       <div className='subTag'>
        <p1>{props.tag1}</p1>
      <p2>{props.tag2}</p2>
       </div>
    </div>
    
    <div className="bottom">
      <div>
        <h3 className='bottom_h3'>{props.pay}</h3>
        <p1 className='bottom_p1'>{props.location}</p1>
      </div>
       <button>Apply Now</button>
    </div>
    
    </div>
  )
}

export default card
