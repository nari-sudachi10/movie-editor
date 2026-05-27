export default function Sidebar({

    videos,
    setCurrent,
    openVideo

}){

    return(

	<div className="sidebar">

	    <h2>素材</h2>

	    <input

		type="file"

		multiple

		accept="video/*"

		onChange={openVideo}

	    />

	    {videos.map(
		(v,i)=>(

		    <div

			key={i}

			draggable

			onDragStart={(e)=>{

			    e.dataTransfer.setData(

				"video",

				JSON.stringify(v)

			    )

			}}

			onClick={()=>{

			    setCurrent(
				v.url
			    )

			}}

		    >

			<video

			    src={v.url}

			    muted

			    style={{

				width:"100%",

				height:"80px",

				objectFit:"cover",

				borderRadius:"10px"

			    }}

			/>

		    </div>

		)
	    )}

	</div>

    )

}
