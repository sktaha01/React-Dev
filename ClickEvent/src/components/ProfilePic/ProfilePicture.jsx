function ProfilePicture(){

    let URL = './src/assets/Vegeta.png'

    let styles = {
        height:300,
    }

    const handleClick = (e) => {
        e.target.style.display="none";
    }

    return(<img src={URL} style={styles} onClick={(e)=>handleClick(e)}></img>)


}
export default ProfilePicture