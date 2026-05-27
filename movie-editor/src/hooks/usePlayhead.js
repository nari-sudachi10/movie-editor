import {useEffect}
from "react"

export default function usePlayhead(

    videoRef,
    timeline,
    setPlayhead

){

    useEffect(()=>{

	const video=
	      videoRef.current

	if(!video)
	    return


	function updateBar(){

	    const progress=

		  video.currentTime
	    /
		  video.duration


	    const width=

		  (video.duration||1)
		  *
		  40


	    setPlayhead(
		progress
		    *
		    width
	    )

	}


	video.addEventListener(
	    "timeupdate",
	    updateBar
	)

	return()=>{

	    video.removeEventListener(
		"timeupdate",
		updateBar
	    )

	}

    },[
	timeline
    ])

}
