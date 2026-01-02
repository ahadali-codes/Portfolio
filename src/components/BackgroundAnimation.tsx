const BackgroundAnimation = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-accent/8 rounded-full blur-3xl animate-float-medium" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float-fast" />
      
      {/* Moving particles */}
      <div className="absolute top-20 right-20 w-2 h-2 bg-primary/40 rounded-full animate-particle-1" />
      <div className="absolute top-40 left-20 w-1.5 h-1.5 bg-accent/50 rounded-full animate-particle-2" />
      <div className="absolute bottom-40 right-40 w-2 h-2 bg-primary/30 rounded-full animate-particle-3" />
      <div className="absolute top-60 right-1/3 w-1 h-1 bg-accent/60 rounded-full animate-particle-4" />
      <div className="absolute bottom-60 left-40 w-1.5 h-1.5 bg-primary/40 rounded-full animate-particle-5" />
      
      {/* Grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
    </div>
  );
};

export default BackgroundAnimation;
