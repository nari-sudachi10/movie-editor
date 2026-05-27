import {FFmpeg}
from "@ffmpeg/ffmpeg"

import {fetchFile}
from "@ffmpeg/util"

const ffmpeg=
      new FFmpeg()

export async function
exportVideo(
    timeline,
    setCurrent
){

    if(
	timeline.length<2
    ){

	alert(
	    "2個以上必要"
	)

	return

    }

    await ffmpeg.load()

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

	await ffmpeg.writeFile(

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

	txt +=
	    `file video${i}.webm\n`

    }

    await ffmpeg.writeFile(

	"list.txt",

	new TextEncoder()
	    .encode(txt)

    )

    await ffmpeg.exec([

	"-f",
	"concat",

	"-safe","0",

	"-i",
	"list.txt",

	"-c",
	"copy",

	"output.webm"

    ])

    const data=
	  await ffmpeg.readFile(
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
