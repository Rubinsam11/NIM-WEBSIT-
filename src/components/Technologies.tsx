import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const techStack = {
  "AI & ML": [
    "Python", "TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "Keras",
    "LangChain", "OpenAI API", "Hugging Face", "MLflow"
  ],
  "Cloud & DevOps": [
    "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Jenkins",
    "GitHub Actions", "Terraform", "Firebase", "DigitalOcean"
  ],
  "Web & Mobile": [
    "React.js", "Next.js", "Node.js", "Django", "Flutter", "React Native",
    "TypeScript", "GraphQL", "FastAPI", "Vue.js"
  ],
  "Data & Analytics": [
    "SQL", "PostgreSQL", "MongoDB", "Power BI", "Tableau", "Apache Spark",
    "Pandas", "NumPy", "BigQuery", "Databricks"
  ]
};

export const Technologies = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Technologies We <span className="text-primary">Master</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Leveraging cutting-edge tools and frameworks to build powerful solutions
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="AI & ML" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              {Object.keys(techStack).map((category) => (
                <TabsTrigger key={category} value={category} className="text-sm">
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(techStack).map(([category, technologies]) => (
              <TabsContent key={category} value={category}>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                  {technologies.map((tech, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-lg border border-border bg-card hover:border-primary/30 hover:shadow-elegant transition-all duration-300 text-center group cursor-pointer"
                    >
                      <span className="text-sm font-medium group-hover:text-primary transition-colors">
                        {tech}
                      </span>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
};
