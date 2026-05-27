export default function Timeline({

    timeline,
    thumbs,
    playhead,
    moveBar,
    save,
    setTimeline

}){

    function handleDrop(e,targetIndex=null){

	e.preventDefault()

	const videoData=
	      e.dataTransfer.getData(
		  "video"
	      )

	const dragIndex=
	      e.dataTransfer.getData(
		  "index"
	      )

	const newTimeline=
	      [...timeline]


	if(videoData){

	    const video=
		  JSON.parse(
		      videoData
		  )

	    save(timeline)

	    if(
		targetIndex===null
	    ){

		newTimeline.push(
		    video
		)

	    }else{

		newTimeline.splice(
		    targetIndex,
		    0,
		    video
		)

	    }

	    setTimeline(
		newTimeline
	    )

	    return

	}


	if(
	    dragIndex!==""
	){

	    const item=

		  newTimeline.splice(
		      dragIndex,
		      1
		  )[0]


	    if(
		targetIndex===null
	    ){

		newTimeline.push(
		    item
		)

	    }else{

		newTimeline.splice(
		    targetIndex,
		    0,
		    item
		)

	    }

	    setTimeline(
		newTimeline
	    )

	}

    }



    return(

	<div

	    className="timeline"

	    onDragOver={(e)=>{

		e.preventDefault()

	    }}

	    onDrop={(e)=>
		handleDrop(e)
	    }

	>

	    <div

		onMouseDown={(e)=>{

		    function drag(ev){

			moveBar(ev)

		    }

		    window.addEventListener(
			"mousemove",
			drag
		    )

		    window.addEventListener(
			"mouseup",
			()=>{

			    window.removeEventListener(
				"mousemove",
				drag

			    )

			},{
			    once:true
			})

		}}

		style={{

		    position:"absolute",

		    width:"4px",

		    height:"100%",

		    background:"white",

		    left:"50%",

		    transform:
		    "translateX(-50%)",

		    zIndex:100,

		    cursor:"ew-resize"

		}}

	    ></div>


	    <div

		style={{

		    display:"flex",

		    gap:"10px",

		    transform:
		    `translateX(${500-playhead}px)`,

		    transition:
		    "transform 0.05s linear"

		}}

	    >

		{timeline.map(
		    (v,i)=>(

			<div

			    key={i}

			    draggable

			    onDragStart={(e)=>{

				e.dataTransfer.setData(
				    "index",
				    i
				)

			    }}

			    onDrop={(e)=>
				handleDrop(
				    e,
				    i
				)
			    }

			    onDragOver={(e)=>{

				e.preventDefault()

			    }}

			    style={{

				width:
				`${(v.duration||5)*40}px`,

				height:"90px",

				background:"#333",

				position:"relative",

				overflow:"hidden",

				borderRadius:"10px",

				flexShrink:0

			    }}

			>

			    <div

				style={{

				    display:"flex",

				    overflow:"hidden",

				    height:"80px",

				    alignItems:"center"

				}}

			    >

				{

				    thumbs[v.name]
				    ?.map(
					(img,j)=>(

					    <img

						key={j}

						src={img}

						style={{

						    width:"60px",

						    height:"80px",

						    objectFit:"cover",

						    flexShrink:0

						}}

					    />

					)

				    )

				}

			    </div>

			    <button

				style={{

				    position:"absolute",

				    right:"5px",

				    top:"5px",

				    width:"22px",

				    height:"22px",

				    border:"none",

				    borderRadius:"50%",

				    background:"#555",

				    color:"white",

				    cursor:"pointer"

				}}

				onClick={()=>{

				    save(
					timeline
				    )

				    setTimeline(

					timeline.filter(
					    (_,index)=>
					    index!==i
					)

				    )

				}}

			    >

				×

			    </button>

			</div>

		    )

		)}

	    </div>

	</div>

    )

}
