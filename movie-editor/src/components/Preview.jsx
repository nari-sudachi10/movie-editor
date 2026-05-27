export default function Preview({

    current,
    videoRef

}){

    return(

	<div className="preview">

	    {current ?(

		<video

		    ref={videoRef}

		    src={current}

		    controls

		    style={{

			maxWidth:"100%",

			maxHeight:"100%",

			objectFit:"contain"

		    }}

		/>

	    ):(

		"プレビュー"

	    )}

	</div>

    )

}
