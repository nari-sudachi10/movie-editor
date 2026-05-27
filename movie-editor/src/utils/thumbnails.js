export function makeThumbnails(

    name,
    url,
    setThumbs

){

    const video=
	  document.createElement(
	      "video"
	  )

    video.src=url

    video.muted=true

    video.onloadedmetadata=
	()=>{

	    const duration=
		  video.duration

	    const canvas=
		  document.createElement(
		      "canvas"

		  )

	    canvas.width=160

	    canvas.height=90

	    const ctx=
		  canvas.getContext(
		      "2d"
		  )

	    const imgs=[]

	    let t=0

	    function capture(){

		video.currentTime=t

	    }

	    video.onseeked=
		()=>{

		    ctx.drawImage(

			video,

			0,
			0,

			160,
			90

		    )

		    imgs.push(

			canvas.toDataURL()

		    )

		    t+=2


		    if(
			t<
			    duration
		    ){

			capture()

		    }else{

			setThumbs(
			    prev=>({

				...prev,

				[name]:
				imgs

			    })
			)

		    }

		}

	    capture()

	}

}
