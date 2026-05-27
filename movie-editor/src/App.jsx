import {useState,useRef}
from "react"

import Sidebar
from "./components/Sidebar"

import Preview
from "./components/Preview"

import Timeline
from "./components/Timeline"

import useUndo
from "./hooks/useUndo"

import usePlayhead
from "./hooks/usePlayhead"

import {
    makeThumbnails
}
from "./utils/thumbnails"

import {FFmpeg}
from "@ffmpeg/ffmpeg"

import {fetchFile}
from "@ffmpeg/util"


function App(){

    const [videos,setVideos]
	  =useState([])

    const [current,setCurrent]
	  =useState(null)

    const [timeline,setTimeline]
	  =useState([])

    const [thumbs,setThumbs]
	  =useState({})

    const [playhead,setPlayhead]
	  =useState(300)

    const videoRef=
	  useRef(null)

    const ffmpegRef=
	  useRef(
	      new FFmpeg()
	  )

    const {save}
	  =
	  useUndo()


    usePlayhead(

	videoRef,
	timeline,
	setPlayhead

    )


    function moveBar(e){

	const rect=

	      document
	      .querySelector(
		  ".timeline"
	      )
	      .getBoundingClientRect()

	const x=
	      e.clientX-
	      rect.left

	setPlayhead(x)

	if(
	    videoRef.current
	){

	    const duration=
		  videoRef.current.duration

	    if(duration){

		videoRef.current.currentTime=

		(x/1000)
		    *
		    duration

	    }

	}

    }



    function openVideo(e){

	const files=
	      e.target.files

	for(
	    const file
	    of files
	){

	    const url=
		  URL.createObjectURL(
		      file
		  )

	    makeThumbnails(

		file.name,
		url,
		setThumbs

	    )

	    const temp=
		  document.createElement(
		      "video"
		  )

	    temp.src=url

	    temp.onloadedmetadata=
		()=>{

		    setVideos(
			prev=>[
			    ...prev,
			    {

				name:file.name,

				url:url,

				duration:
				temp.duration

			    }
			]
		    )

		}

	}

    }


    async function exportVideo(){

	if(
	    timeline.length<2
	){

	    alert(
		"2個以上追加"
	    )

	    return

	}

	await ffmpegRef.current.load()


	for(
	    let i=0;
	    i<timeline.length;
	    i++
	){

	    const file=

		  await fetch(
		      timeline[i].url
		  )

	    const blob=
		  await file.blob()

	    await ffmpegRef.current
		.writeFile(

		    `video${i}.webm`,

		    await fetchFile(
			blob
		    )

		)

	}


	let txt=""

	for(
	    let i=0;
	    i<timeline.length;
	    i++
	){

	    txt+=
		`file video${i}.webm\n`

	}


	await ffmpegRef.current
	    .writeFile(

		"list.txt",

		new TextEncoder()
		    .encode(txt)

	    )


	await ffmpegRef.current.exec([

	    "-f",
	    "concat",

	    "-safe",
	    "0",

	    "-i",
	    "list.txt",

	    "-c",
	    "copy",

	    "output.webm"

	])


	const data=

	      await ffmpegRef.current
	      .readFile(
		  "output.webm"
	      )


	const url=

	      URL.createObjectURL(

		  new Blob(
		      [data.buffer],
		      {
			  type:
			  "video/webm"
		      }
		  )

	      )

	setCurrent(url)

    }


    return(

	<div className="app">

	    <Sidebar

		videos={videos}

		setCurrent={setCurrent}
		openVideo={openVideo}

	    />


	    <div className="main">

		<div className="previewArea">

		    <Preview
			current={current}
			videoRef={videoRef}
		    />

		</div>

		<div className="timelineArea">

		    <Timeline

			timeline={timeline}

			thumbs={thumbs}

			playhead={playhead}

			moveBar={moveBar}

			save={save}

			setTimeline={setTimeline}

		    />

		</div>

		<button

		    className="exportButton"

		    onClick={exportVideo}

		>

		    書き出し

		</button>

	    </div>

	</div>

    )

}

export default App
