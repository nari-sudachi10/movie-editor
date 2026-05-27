import {useState} from "react"

export default function useUndo(){

    const [history,setHistory]=
	  useState([])

    function save(state){

	setHistory(
	    prev=>[
		...prev,
		state
	    ]
	)

    }

    function undo(
	setState
    ){

	if(
	    history.length===0
	)
	    return

	const last=
	      history[
		  history.length-1
	      ]

	setState(last)

	setHistory(
	    history.slice(
		0,
		-1
	    )
	)

    }

    return{
	save,
	undo
    }

}
