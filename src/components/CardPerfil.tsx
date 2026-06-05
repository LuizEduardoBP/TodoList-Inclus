interface CardPerfilProps {
    nome: string;
    cargo: string;
    bio: string;
    fotoUrl?: string;
}

export function CardPerfil({ nome, cargo, bio, fotoUrl = "https://picsum.photos/150" }: CardPerfilProps) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-300 p-6 max-w-sm text-center">
            <img
                src={fotoUrl}
                alt={`Foto de perfil de ${nome}`}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover ring-2 ring-blue-500 ring-offset-2"
            />
            <h2 className="text-xl font-semibold text-gray-900">{nome}</h2>
            <p className="text-sm font-medium text-blue-600 mb-3">{cargo}</p>
            <p className="text-gray-600 text-sm leading-relaxed">{bio}</p>
        </div>
    );
}