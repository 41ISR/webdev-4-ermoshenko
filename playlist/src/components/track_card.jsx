
// Родительский компонент
function App() {
    const trackName = "Иван Петров";
    const trackArtist = 25;
    
    return (
        <div>
            <UserCard name={userName} age={userAge} />
        </div>
    );
}

// Дочерний компонент
function UserCard(props) {
    return (
        <div className="user-card">
            <h2>{props.name}</h2>
            <p>Возраст: {props.age}</p>
        </div>
    );
}