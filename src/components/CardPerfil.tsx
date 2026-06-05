interface CardPerfilProps {
    nome: string;
    cargo: string;
    bio: string;
    fotoUrl?: string;
}

export function CardPerfil({ nome, cargo, bio, fotoUrl = "https://picsum.photos/150" }: CardPerfilProps) {
    return (
        <div className="card-perfil">
            <img
                src={fotoUrl}
                alt={`Foto de perfil de ${nome}`}
                className="card-perfil-img"
            />
            <h2 className="card-perfil-nome">{nome}</h2>
            <p className="card-perfil-cargo">{cargo}</p>
            <p className="card-perfil-bio">{bio}</p>
        </div>
    );
}