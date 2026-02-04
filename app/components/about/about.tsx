const About = () => {
	return (
		<div
			className="relative w-full min-h-[400px] bg-cover bg-center bg-no-repeat"
			style={{ backgroundImage: "url('/background1.png')" }}
		>
			<div className="absolute bottom-50 left-3 p-5 px-7 font-bold uppercase text-white text-shadow-2xs">
				Seminovos que elevam o seu padrão <br />
				<div className="font-bold text-base uppercase rounded-xl bg-red-800 text-white w-fit px-4 py-2 text-center">
					Confira nossos veículos
				</div>
			</div>
		</div>
	);
};

export default About;
