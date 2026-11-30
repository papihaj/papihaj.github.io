const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/NoteMarkdown-Ciab5uqZ.js","assets/index-ButUjtJN.js","assets/index-CsuLzrfs.css"])))=>i.map(i=>d[i]);
import{r as p,j as e,L as x,a as q,u as D,P as L,_ as N}from"./index-ButUjtJN.js";const R=`---
date: 2026-11-02
tags:
  - aws-exam
---
I have an AWS exam scheduled for the end of month that I am required to complete for work - so apologies in advance to the readers for having to read my logs today about networking or load balancing but alas, some days it be like that.

I think it's interesting to learn even though I don't directly work with these details day by day but I do hear them in passing in work conversations so am happy that I can understand some of these terms after today's lectures:

- HTTP carries url path, headers
- IP gets packets to right machine 
- TCP/UDP uses port to get to right program on machine 

- AWS has 3 load balancers (classic being deprecated):
	- application based - routes on URL, query string, paths
	- network based - routes on connection 
	- gateway based - sends traffic through third-party firewall applications for inspection prior 

Something super interesting (in this context atleast) that I learned today is that a load balancer will use its certificate to decrypt HTTPS traffic so the instance behind it will not have to work on that and just simply will receive the plain HTTP request instead. Hurrah! 


`,E=`---
date: 2026-11-08
tags:
  - thoughts
---
Happy Diwali! Short log as I've been busy with festivities and family events. 
![[Pasted image 20261108222635.png|195]]

I have been seeing lots of AI-generated posters in my Whatsapp forwards this year relative to last, and it made me think: *Why do all AI generated posters look the same?* I think there is an interesting reason which I'll go into in another future log about the technology i.e. RHLF/law of averages as well as human behaviour behind this phenomena. 
What are the tells that give away AI posters and is there anything we could do to make it look less AI-y? 

When I look at these posters, it's usually a mix of a few things:
- Too much busyness with words, details
- Having a lack of any fixed templates/references for the models to compare to 
- Generic texts i.e. ChatGPT voice 
- More is more 

I think less clutter and direction for specific art styles could have the biggest gains for the average person using these tools. Wishing everyone a happy Diwali and all of you a year ahead full of prosperity and good health and all good things! 
`,F=`---
date: 2026-11-01
tags:
  - python
---
- Came across [this video](https://www.youtube.com/watch?v=QVdf0LgmICw) while trying to understand the terminology behind something I had known intuitively about the scope of variables in Python
- **LEGB** stands for **Local, Enclosing, Global, Built-In** rules
	- **local** - variables defined within a function 
		- if updating variables within function, updates will remain in the context of function unless variables being updated are defined as global 
	- **enclosing** - in local scope of enclosing function (function levels up)
		- can use nonlocal statement i.e. to affect outer function variable updates  
	- **global** - declared at top of module (global keywords not necessary) 
		- if updating global variable inside function, need to explicitly state global keyword to make the outer global variable update 
	- **built-in** - names preassigned in Python i.e. min/max 
		- can actually be overwritten with custom functions, so need to be careful to not do that! (I did not know this actually)
- the order is important, it tells you order in which the rules are applied `,M=`---
date: 2026-11-05
tags:
  - aws-exam
---
Today I have learned the difference between S3 storage tiers so I'll explain them in my log for today. AWS S3 is actually ubiquitous in industry and most of the companies in the world use them as storage solutions. Interestingly, a pertinent example for the day is that NASDAQ stores past stock history in the S3 Glacier storage classes and by the end of this log, you'll understand why. 

![[C115D99F-F0E1-4F7F-A4D9-D96EAB3A9B7E_1_201_a.jpeg|263]]

S3 is known as AWS's storage solution. 
- All classes are atleast 99.999999999% (11 nines) durability meaning that if you store 10 million objects, only 1 object is expected to be lost every 10 000 years 
- Availability refers to how reliably you can access your data when requested 

Therefore, the tier of the AWS storage solution you pick will be dependent on how fast and often you require your data to be retrieved 

- S3 Standard is the default for frequently accessed data 
- If data in Infrequently Accessed, storage can be moved to S3 Standard-IA which is for data that is infrequently needed but must be retrieved instantly when requested
- Data can also be stored in One Zone-IA as well, but if the AZ is destroyed, owners must be accepting of needing to have data recreated 
- S3 Glacier Instant Retrieval is for data that does not need to be accessed frequently and can be stored in this other class but can be retrieved in milliiseconds when needed
- S3 Glacier Flexible Retrieval is the same, but rather taking minutes to hours (upto 12)
- Lastly, S3 Glacier Deep Archive is the same as above but could take from 12 - 48 hours 
- Intelligent Tiering can move objects between these tiers based on usage automatically  

![[Pasted image 20261105212516.png]]



`,W=`---
date: 2026-11-27
tags:
  - agents
---
Hello readers! As someone who's been working with agents for almost a year now, I wanted to do a couple logs dedicated to how I understand agents and how I build them. In my day job, I am working to create agents to automate and make real world data workflows faster. 

I personally like to think of agents as a big while loop. While some condition, the agent will keep working and then after the condition is fulfilled, it will stop. 
\`\`\`
while condition:
	agent goes brrrrr
return final_output
\`\`\`

Agents are composed of 3 parts:
1. system - the design, architecture
2. data - the context, training examples
3. evaluations - this is important as bad evaluations can make a bad model look great. 

In this log, I will cover the agent system which has these pieces: planning and reasoning, memory, tools, actions, the environment and the LLM of course. I've done a [brief dive into evaluations](https://joharapurkar.com/daily/agentic-evals-are-not-an-afterthought) but will go into that in a future log, and data I can cover afterwards as well. 

The agent refers to a LLM that has planning and reasoning capabilities, memories, and tools that they will use in combination to guide their actions. They will observe the environment and will act in the environment. Going back to the while loop, this means the agent can take actions and after some result from the environment is returned, the agentic loop can stop.

Planning and reasoning capabilities can help agents break down problems. There's different types of reasoning (e.g. Chain of Thought or ReACT) but in general, reasoning helps us understand why agents might take certain actions. We can use their reasoning traces to debug and adjust prompts. For instance, an agent acts in a certain way - if we look at their reasoning traces, we can deep dive on why and adjust the prompting or some other parameter. 

Tools refers to external capabilities available to the model. For instance, a tool could include an isolated module such as disease-code-retrieval. We could instruct the agent that it has access to such a tool and we can provide a tool registry to the agent so that it can call this specific tool if the codes are needed by the agent to execute a task. 

Memory I have covered in a [prior log as well](https://joharapurkar.com/daily/memory-with-agents-in-smallville), and this refers to past experiences that can be used as specific knowledge for agents to further act on. Often, the context stream cannot retain all event data especially if agents are long-horizon working agents, so memory is important in these cases to ensure past insights can be compacted for agents to draw from afterwards for context. Not every agent needs memory - the alternative could be that data is being saved in external stores instead. In the project that I work in, rather than saving memories, we save states and checkpoints for the ID of the run so that future subagents or the agent continuing to work can retrieve that ID - I suppose in a way, this is closer to persistence rather than memory. 

The environment is what the agent works in and executes actions and uses the outputs to feed back into itself. For instance, if an agent needed to run a SQL query, it could have access to a Snowflake environment and warehouse to run the query and after running, it's outputs would be returned back to the agent. 

The LLM is the main brain - the reasoning agent and the degree to which it has control can impact the whole agent's flexibility. If it is the one deciding which steps to take next, which sub-agents to call, it will be a more agentic driven example. This is where the LLM is processing the memories, the plans and decide the tools to call and observe the outputs and deciding what to do next. Alternatively, if there is code deciding the next steps or actions, this is more of a workflow system rather than agentic. This dial of more agentic or more code-driven can be upto the designers of the agent system. 

![[Pasted image 20261127185946.png|489]]


`,B=`---
date: 2026-11-06
tags:
  - evals
---
Let's take a break from AWS content for today! (hurrah) Today I will answer some critical questions related to a topic I'm interested in which is AI evaluations i.e. ensuring agentic/LLM-generated outputs are reliable and dependable enough within the healthcare landscape. 

In a recent DS meeting I was co-leading, someone asked about why agentic evaluations are important as we have great models nowadays. Every new model hits new benchmarks and these great models are now great at producing excellent SQL and not straying from the plan, etc. Why are evaluations still important then?

It's a good question and to answer this, we have to separate the model from the system the model is deployed within. Although model scores are improving, this doesn't translate directly to 100% reliable production and system behaviour at all times. The benchmarks for top of the line models do not capture systemic metrics such as tool failure, API failures, context-changes or changes in user variability. Only system level evaluations can surface these. Even changing something as simple as a prompt could have regressions but these won't be caught unless evaluations are implemented (for example, running evaluations as a pre-merge check).

To capture these metrics, we must collect traces (i.e. step records, tool calls, outputs of a run) to evaluate such workflows. Only then can we measure metrics such as costs, latencies, tool success, task success. It's imperative to continue doing this even after launch. We also need to monitor for drift continuously so we can be proactive with changes to our products and systems and catch regressions early. These metrics can also be tied directly to business outcomes:
- collecting token costs means you can have better intuition about system scalability
- task completion metrics can help you understand operational reliability (especially critical in health)
- latency can help with understanding user experiences
Overall, evaluations matter greatly and must be a key counterpart to building agentic systems, not an afterthought. 


`,X=`---
date: 2026-11-11
tags:
  - thoughts
---
Taking a break from AWS for today. I saw this tweet a while back and thought it was interesting and I'll try to put down my thoughts about this today - scrambled as they may be.

![[Pasted image 20261111205545.png|392]]

Even though we all think AI is so ubiquitous and life changing and it must be applied everywhere and there's nothing left for humans to do ... I really don't think that's the case at all. According to this graph, let's assume that the top 1-10% are the real AI heavy users that are good at their craft of learning how to turn AI into something that's useful/productive. That means there's the remaining rest of the world that has **little idea** about the potential of AI. The bottom 50%'s AI usage potentially limits to just thinking of ChatGPT as being a better-search tool than Google. In the bottom 50%, there's plenty of opportunities remaining to be solved with AI. 

I heard in a podcast that after the camera was invented, it was used initially for filmmaking but only if the camera was stationary as the sets changed, scene after scene. After 10 years of this, only then did technology catch up to the point that they were able to make cameras that moved easily and were not as bulky - which then revolutionized the field of filmmaking creating whole new professions. 

With every era of a new technology being introduced, there will be time needed for it to diffuse into the economy. With AI just being introduced, there's still years and years of exploration of AI being applied. In this world of AI, where everything is new and all of us learning to figure out how to work - then it remains that the biggest challenge would be our imaginations and figuring out how AI can be made helpful in every part of the world. 

In my work, I think about how even though we have agents today that we have created to mimic or replicate how humans work (similar to how early film captured theatre-style) maybe in the next phase, that will change. Maybe we'll identify new ways for agents to work that are more well-suited for agents and less for humans. There's still so much innovation to be had I think. `,U=`---
date: 2026-09-25
tags:
  - algorithms
---
The week has drawn to an end, hurrah!  Today the learnings are slim, had some meetings for an important project which took up quite a lot of my time and brainpower. 
Today I had just an algorithm-problem I solve. With these problems, I try to solve without AI assistance as well as time-box myself. 
I solved a variation of this [problem](https://python-forum.io/thread-32120.html). The aim was that I needed to find the first letter in a word that broke alphabetical order (i.e. the last E in Beehive). The way that I solved this problem included looking at the ord of the char while iterating through all the characters in the word. After reviewing the problem and taking some time away, I realize I could have just compared the characters with a (char1) < (char2) as Python can compare strings alphabetically.  Big whoop. I also did not ensure my function had consistent return types as when I had a failure, I returned the char but if a success, I didn't return anything at the end and should have returned None (not to mention raising a ValueError for invalid input). I think these problems I timebox myself to do are helpful as it helps me become a better thinker/programmer, which is incredibly important in the age of AI. I also realize something else I can do when writing a function is to create type hints before my code i.e. something like the following so that I can ensure I have the right returns. That's all for today! On and forwards! 

\`\`\`
def what_program_should_do(word:str) -> str | None:
\`\`\`

`,J=`---
date: 2026-11-04
tags:
  - aws-exam
---
Lots of more AWS exam preparation today. I am now fully confident and able to read and understand twisty-windy architecture diagrams like the following. Feel free to contact me to assist your comprehension of complicated architecture diagrams if you're out of tokens :) 
![[Pasted image 20261104112037.png|410]]

Here's an aggregate summary of many days topics on how your architecture flow would look like if you needed to access a web application (instance) on AWS infra. I will be following the below diagram which is an easier diagram to explain than the one above:

- First, you as the user would need to navigate to the web-address for the application (let us imagine the web address is the ELB which redirects traffic to one of three instances for the web application you are interested in)
- If you have visited the address prior, through DNS caching, then you will be able to visit immediately else you will have to navigate the Route 53 process to find the correct web address
- Then you will navigate to the ELB, which is hosted in public subnet i.e. accessible over public internet 
- Following this, the ELB will forward the request to be fulfilled by a instance in a private-subnet 
- Let us also imagine the ELB and private subnet and data subnets are all in the VPC (virtual private cloud). The ELB is simply in the public subnet of the VPC.
- This means these subnets in the VPC can route to each other through local routes and security groups can determine if these are allowable connections i.e. instance to ElastiCache is allow
- Then the request from your instance in the private subnet will redirect to the ElastiCache and if request has been cached, will return the request to the instance. Else, it will go to the RDS and read/write data and also cache that request in ElastiCache (if lazy-loading strategy)
- Then the request will go back to your private subnet and then ELB and then back to the end-user 
![[Pasted image 20261104105551.png|441]]

`,Y=`---
date: 2026-10-03
tags:
  - bayesian
---
I picked up a Bayesian Statistics textbook. It's common in everyday life to collect data to support our existing beliefs. Rather, the Bayesian approach starts with a prior belief, then assessing the data, and then most importantly, updating those beliefs based on how well your hypothesis explains the data. Evaluating competing hypotheses can help you update beliefs based on those hypotheses with greater probabilities. 
A bit untechnical for a daily-learning but hey ho, it be that way sometimes. 
`,Q=`---
date: 2026-11-07
tags:
  - systems-design
  - aws-exam
---
A light log as it's Diwali and there's lots to do and celebrate! 

For some light reading, I picked up [Designing Data-Intensive Applications](https://www.goodreads.com/en/book/show/23463279-designing-data-intensive-applications) to gain more intuition about design of software applications and systems design.![[Pasted image 20261107222406.png|244]]

To my surprise, I find it to be a great counterpart to my AWS course study. It's nice to know that my studying for this exam isn't futile and the course knowledge is  relevant to understanding the design of applications better. 

The first chapter focuses on Reliable, Scalable and Maintainable Applications and I'll briefly define them here:
- Reliability: system should work correctly even in face of adversity
- Scalability: as system grows, there should be reasonable ways of dealing with that growth
- Maintainability: As different people work on the system, they should be able to work productively regardless if it's maintenance of current work or adapting to new use cases 

That's all for today! Happy Diwali! 
`,Z=`---
date: 2026-11-29
tags:
  - agents
---
Covering agentic design patterns today - these are concepts I think is easy to intuitively understand but I found this [source from Anthropic](https://www.anthropic.com/research/building-effective-agents) that helps me put a name to all the different patterns I've worked with this year. 

Patterns:
- Prompt chaining - break problem into smaller steps
- Routing - route task to right LLM
- parallelization - split up work amongst threads
- Orchestrator workers - break into subtasks and assign workers for the subtasks 
- Evaluator-optimizer - create output, evaluate output and then iterate 

Prompt Chaining
- Instead of one LLM doing all the work, can break down task and then have different LLM's work on parts of the task
- Might be higher latency but easier if task is too complicated for one LLM to do
- A good example could be if user has questions for complicated multi-step queries involving database operations - one LLM could take the information from user and create a SQL query and execute, and then another LLM could take the outputs from the SQL and structure into a report for the end-user to read
![[Pasted image 20261129184629.png|565]]


Routing
- This pattern is used when there are different choices or categories for the input to be routed and each approach will have different LLM with different model or prompt for handling the input. The router agent will decide which LLM to route the query to. 
- This is good for money savings, time for example, routing to cheaper versus expensive models depending on query type. Also an example could be customer service agents where general queries go to an initial agent but another refund query goes to a payment specific agent. 
![[Pasted image 20261129185603.png|639]]

Parallelization
- Two types here! 
- Sectioning = section of parts of the input are routed to different LLM's so there's processing happening in parallel and then the combination can be aggregated.
	- A good example could be where one pathway is for generating response but the other pathway can act as a guardrail and determines if there is an inappropriate request. this means if the request is deemed appropriate, the answer can be sent to user. This approach reduces latency as multiple steps are done in parallel.
- Voting = running same query by various LLM's and aggregator will go by the most voted/majority answer from the separate paths 
	- A good example case is when deciding which numerical/quantitative answer to return back to the user, the correct answer is the one that majority of the LLM's have settled on.
![[Pasted image 20261129185958.png|583]]

Orchestrator workers
- Can use an orchestrator LLM to dynamically breakdown tasks 
- This is used when you have unpredictable work, and when the # and nature of subtasks is uncertain e.g. create Photoshop from scratch
![[Pasted image 20261129190628.png|583]]


Evaluator-optimizer 
- Here, the LLM can create a solution and this solution can goes to another LLM for feedback and this will continue in a loop until the an output is finally accepted i.e. output is totally optimized
- For this, there needs to be a 1) rubric for success and 2) LLM is capable of judging i.e. not subjective feedback
- This is good for when you need to make sure your output is optimized i.e. code can be reviewed by another agent and optimized until final code output is of high quality 
![[Pasted image 20261129190848.png|579]]

Your system could involve a combination of these design patterns e.g. one part is orchestrator-workflow and another is prompt chaining and these separate parts could be executed in parallel. `,G=`---
date: 2026-11-25
tags:
  - aws-exam
---
I had my AWS Certified Developer Associate exam scheduled a few days ago and unfortunately... I am now fully qualified to implement load balancing with a fair share of data sharding, encryption (envelope method only!) with automatic key rotation, and API Gateway caching, especially for rather simplistic applications such as a to-do app.

![[Pasted image 20261125094007.png|202]]

All jokes aside, although I don't see certifications as being uber-useful in this day where you can search up anything and application > theory, as someone coming from a non-DevOps background, being mandated to take this exam by my workplace meant that I was getting paid to learn about what it takes to run applications in production. I think as companies are creating ambitious roadmaps and plans for the development of AI products, they are looking inwards at talent to identify ways they can grow and track their workforce's talents so the workforce is capable of building. The exam would be one such way. Even though there are a ton of AWS-specific products and tools I had to learn about, overall I did gain a good understanding application development practices. 

I'll try to summarize as best I can but I want to emphasize that this is not a comprehensive exam review. It's just a summary and key takeaways. 

The exam covers 4 overall sections and I'll go over the main learnings from these 4 sections:
1) Development with AWS services 
2) Security
3) Deployment 
4) Troubleshooting and Optimizations 

*Development with AWS services* 
When creating an application, you want it to be highly available, which means it's accessible in case there are failures as well as scalable which means the application is accessible to users - regardless of the amount of users. 
There are a ton of AWS-specific services such as Lambda which is serverless (don't need to manage server, microVM's run in the background) and it runs your code when triggered by events or asynchronously. 
S3 is storage services - there's different tiers and you can create event notifications so if something is uploaded to an S3, it could trigger an event. The event could go into SNS (simple notification service) and a subscriber, such as Lambda could receive the events. Alternatively, the event could go into a SQS (simple queue service) which the Lambda could poll. 
EC2 refers to virtual servers in the EC2 (Elastic Compute Cloud), and these are used to run applications. API Gateways are a front-door that expose the backend services such as AWS services.  

DynamoDB is a horizontally-scalable NoSQL database where you can query based on partition + sort-key combination. The advantage of this database over a relational database (RDS) is that it scales horizontally compared to RDS which is better when you have many joins/complex queries. If needing to query based on other keys, you could look into creating local secondary index or global secondary index depending on the keys you are looking at. With learning about DynamoDB, I learned about optimistic locking which is to prevent overwriting if there are two parallel writes at the same time, where the second write is rejected. Idempotency I also learned about which is to ensure that regardless of number of attempts, the end result should be the same. This concept is important especially when retries may be possible so you want to prevent any case of duplicate actions. This is especially helpful for financial transactions where you do not want duplicate withdrawals (duplicate payments would be nice though).

*Security*
AWS has their own tooling for identity access management. Usually, if you need to access a resource to trigger an event, the caller needs an identity based policy which is attached to your role i.e. developer or your user (however best practices are to attach to roles instead of specific users). Alternatively, the resource can have a resource policy attached e.g. S3 bucket access policy for reading. You can also connect your applications to Cognito for user pools for authenticating users or for identity pools, to exchange credentials for authorization by receiving AWS credentials. 

I also learned about encryption methods such as the symmetric method where you encrypt your data with a single-key, and then that key can be stored. Asymmetric encryption uses a key pair instead of one shared key. The public key encrypts and can be shared freely whereas the private key decrypts and is never shared. Envelop encryption involves using both a plain data key and encrypted key. You encrypt your data with a plain data key, and then discard the plain key. You store the data with the encrypted-key and then when it is time to de-encrypt, the encrypted key is sent to the key management store which then returns the plain-data key and that is used to decrypt your data. 

*Deployment*
Learned lots about traffic shifting and the various methods of updating applications in this section. For instance, to update applications, you can do it all-at-once which is good for testing/development but in production, you may want to instead use rolling with additional batches which means new instances with new application versions are created and although this could increase costs temporarily, you prevent downtime as the existing application versions still exist. There's also rolling which is updating instances a few at a time, or the Immutable approach which involves creating a new auto-scaling group with the new instances and then removing the old instances if deployment is successful. Blue green involves creating a new environment entirely and then swapping the URL's when ready. 
There's a ton of AWS specific services i.e. CloudFormation, SAM, CDK can help with managing the infrastructure as code and there's CI/CD tooling specific to AWS as well for the build/deployment steps such as CodeBuild, CodeDeploy, CodePipeline. 

*Troubleshooting and Optimizations* 
In this section, there are lots of AWS specific services to cover! You can create metrics or alarms and review past historical insights with CloudWatch and trace bugs with X-Ray. CloudTrail is for auditing. If encountering throttling errors which is when many requests are trying your service, you can implement retries with exponential back-off (exponential time waiting until re-trying) or caching. 
Caching is something you can do to optimize your application. You can set up caches in front of databases such as DynamoDB for recent-queries but also cache results from S3 through CloudFront (content delivery network) and you can set this up globally so results can be accessed from the cache if it has been accessed which is known as a cache-hit, else the result can be served from the actual service and then stored in the cache for future requests. Caching can also be set up in front of API gateways. 

Overall, it's great to understand these topics at a high-level and although the exam was super AWS-specific, I'm walking away with a better idea of what it takes to run an application in production and will definitely be carrying this understanding into the products I build next. 

![[Pasted image 20261125095434.png|252]]
(notes while studying for exam!)
`,V=`---
date: 2026-10-31
tags:
  - tools
---
One month ago, I had purchased a (one month) trial of a virtual machine that I needed for running some personal projects using Dokploy. My one month trial was successful and today I needed to move my setup to a virtual machine I have bought for a 1-year period. In doing so, I was surprised by how it was less daunting for me to setup my projects, and I am happy that I know a little bit more than I did before. I thought now would be a good time to record these learnings.

Firstly, what's difference between VM (virtual machine) vs Container vs Dokploy?
- VM runs separate operating system (OS) and kernel. I got a KVM (kernel based virtual machine). 
- Containers share a host's kernel with other containers - are quicker to load (there is no OS to boot) but worse for isolation. If the host kernel is compromised which could happen through processes escaping out of containers (container escape), all containers linked are also compromised. However, it is good to run trusted services on, like mine.
- Dokploy is something I run on top of Docker. It's a self hosted dashboard that tells Docker what to run/adds domains/HTTPS and is a nice UI to manage all your Docker projects.

Here are some foundational terms:
- Dockerfile = describes how to build image
	- Build recipe i.e. each Dockerfile line adds on to the recipe of the image
	- Layer order is important. Good Dockerfiles should have expensive/resource intensive steps at the top and frequently-changed steps afterwards. This is because of caching and reducing build time with Dockerfile. If steps are unchanged, their associated build items are cached. This means less time is needed for the overall build. 
	- However this is also important because you need to stay aware of packages/file versions and update when you can. A great example of why is because a couple days ago, the world was faced with this PHP and Node.js vulnerabilities.
	![[Pasted image 20261031221025.png|660]]
	- I had some applications using Node.js package in their images in my Dockerfile and I realized that I needed to wait for the maintainers to publish an update and then force a version update. My Dockerfile did not automatically update even after the version change was added because all the Dockerfile cache key sees are instructions/local inputs but not anything else i.e. version updates. After doing that, then I needed to redeploy.
- Image = immutable file system involving the dependencies, OS files, libraries and code, built by Dockerfile
	- Immutable because the layers are read-only, and when the Dockerfile is updated - a new image is made but the old is not modified. Each layer is identified by a separate content-hash.
- Registry = shared place to hold all images so it can be sent to other places i.e. production, someone else's computer
	- There are some open-source projects I was using that were stored in registries that I pulled images from to create my own container
- Container = image being run
	- The app running inside a container is what you as an end-user actually use. 
	- Persistent data lives inside volumes. I had stored my settings inside the volumes so it was easy to migrate across VPS changes.
	- Shares the kernel of it's host so if it ever needs a separate kernel/host, then the host has to change. 
- Orchestration (i.e. ECS/Kubernetes/Docker Swarm) can be useful for scheduling, removing failed containers, spreading work, scaling processes. 

`,K=`---
date: 2026-11-20
tags:
  - aws-exam
---
Saw this on my X a week or so ago (the algo must know I'm studying for the exam ig)![[Pasted image 20261105101914.png|504]]

I can't summarize EC2 better than that but in case you are needing additional details, here they are: 

The EC2 instance is a virtual server that runs in the AWS Cloud. You can add a user-data script so that commands you need i.e. installing updates or software can be run as soon as you start an instance, can only do this at the beginning of starting an instance. 

There's an ungodly amount of options:
1) on demand instances - short-term, and cannot be interrupted
2) reserved comes in 1, 3 year plans options 
	1) standard reserved instance - where you can reserve for workloads. cannot change EC2 instance family but bigger discount. 
	2) convertible reserved where you can reserve for workloads but those that might change types so this one lets you change EC2 instance type
3) savings plan also comes in 1, 3 year plans options and here, you commit to a $ amount
4) spot instances - cheap but can be interrupted i.e. 90% off but 2 minute warning in case your instance is turned off. 
5) dedicated hosts - you can have an entire server to yourself, hurrah! 
6) dedicated instance - you get an instance but cannot control the server location. 
7) capacity reservation - you get on-demand capacity but you are billed regardless if you use or not. tied to a single availability zone. 
`,$=`---
date: 2026-11-09
tags:
  - aws-exam
---
Back to AWS content with exam looming soon. Learned about ECS today and finished that lecture for AWS. ECS refers to **Elastic Container Service** and this service lets you manage and control the different tasks/containers you will be running. 
ECS runs on a cluster which means that ECS decides where the tasks will go i.e. which machine will run your task. ECS is similar to Docploy that I had used earlier to manage my Docker container. 
2 ways that tasks can run:
- EC2 launch type which is where you manage the instances
- Fargate: serverless


`,ee=`---
date: 2026-11-14
tags:
  - aws-exam
---
So until yesterday, if I got an error code on a website, I would have lurked on Twitter for someone to explain to me. Now however, I am an error code connoisseur and may start posting my own error code takes. 

![[Pasted image 20261114200743.png|261]]

It's good timing learning this considering all the outages we've had lately. I covered API gateways today for my AWS exam and had to learn about these codes. To give an overview, if it's a 4XX error, this means it was a client-side error but if 5XX, this means it's the server side. 

For 4XX, we have:
- 400 = bad request, invalid i.e. if wrong format to the API 
- 403 = access denied i.e. missing auth or validation/API key 
- 429 = throttling which happens if many requests

For 5XX, we have:
- 500 = internal service error
- 502 = bad gateway which means backend sent wrong response 
- 503 = service unavailable
- 504 = timeout i.e. in API gateway, you will timeout after 29 seconds`,te=`---
date: 2026-09-23
tags:
  - machine-learning
---
After my 9-5, worked on coding multiple-linear regression from scratch. It had been a while since I had studied cost function, gradient descent and thought I was getting a little bit rough with the concepts. So I spent the last few days attempting to learn and use online resources, textbooks, etc. to review without relying on AI. 

A helpful resource while reviewing my fundamentals is this course Deep Learning AI's [Machine learning Specialization](https://www.deeplearning.ai/specializations/machine-learning?_gl=1*4kzwf1*_ga*MTEyNzM2NDc2Ny4xNzg5MTgzMjk5*_ga_FR2MZ1VLMS*czE3OTAyOTE0OTQkbzYkZzEkdDE3OTAyOTE1MTkkajM1JGwwJGgw). 

And late last night I finally was able to do it! My notebook has some pretty scrappy manual learning-rate logging but happy to have done it all with my brain. Next, I will be reviewing the lectures for logistic regression! On and forwards!  

![[Pasted image 20260924191300.png|492]]`,ne=`---
date: 2026-11-03
tags:
  - aws-exam
---
I have been making a ton of progress for my AWS certification exam that is coming up soon and today I covered 2 sections. One about relational databases/caching and the other about the internet web-address mafia, but more officially known as Route 53. 

1) Caching. For AWS to cache RDS, there are two main strategies:
	- Lazy loading which is where you can search cache and then on a cache-miss, read from the database and then cache this request so the next time, requests can be read quicker from the cache.
	- Write-through which is immediately after writing where you cache a request. 
	- You can incorporate TTL (time to live) rules so that cache-eviction process occurs to keep the cache small. When TTL expires, items are removed and in case the cache is full, the least recently used (LRU) cache items are removed first. But removing cache and knowing the timing of the TTL is always a guess/fuzzy rule.
	- *There are only 2 things hard in computer science: cache invalidation and naming things* ~ Phil Karlton

2) Next, DNS basics. 
To understand this, we have to first ask ourselves, how does your internet browser know what address to direct to when given a website, joharapurkar.com for instance? 
Well, your browser has to first check your stub-resolver whether the website has been accessed. If so, then it looks up the address from its cache. But if this is the first time, then it goes to the Local DNS Server, run through your internet provider who does the following look ups: 
- It starts at the root DNS server that is organized by multiple organizations (coordinated by ICANN). It doesn't know individual websites, so it will then direct the local DNS server to search for just the .com (TLD) part. 

![[Pasted image 20261103200303.png|572]]

Then the local DNS server will then ask the TLD DNS server which will return with the address of the SLD DNS server, a name-server (for example Amazon Route 53) that holds records for the SLD (joharapurkar.com). The local DNS server will then route to that server which will return back the actual IP address. This will then be stored in the DNS server's cache and then pass this to the browser which connects to joharapurkar.com using this address.

I think it's so interesting that there's this 'I know a guy' kind-of-chain that you have to keep following until you get your answer. It's actually surprising that the whole internet works this way and it happens in the background whenever you go to a new web-address. Kudos to the internet mafia. `,ae=`---
date: 2026-11-15
tags:
  - aws-exam
---
idempotency: processing same request twice should have same effect as processing once

This is a term I have come across a few times over the course of my study. We can take financial transactions as an example to understand this. 

Let's say you have to send a single withdrawal request for 50 bucks. However, behind the scenes, let's say there two attempts that occur, the second being another attempt because in the first attempt there was some situation - a failure or timeout. But this attempt however could re-start running. 

If this happens, then at the end of the withdrawal request, 100$ should not be withdrawn accidentally. The reason why this doesn't happen is that the the second withdrawal could be prevented. One way to prevent this could be to incorporate something like a lookup in a withdrawal-processed table to see if the withdrawal has gone through. 

We would check based on the ID of the transaction, and this is called an idempotency key.

If the first attempt did not go through, then it will not be logged in the table and then we can ensure that the first attempt was unsuccessful and why the second one will be allowed to process. If a retry with this ID appeared in the table, then it would mean that the first attempt was successful and the second attempt will simply just return the successful response from the first attempt. No matter the amount of retries, the same result should be shown. 

In day to day life, this concept is similar to pressing an elevator button. If you press once or ten times, it will still bring you to your requested floor at the same time. 
`,oe=`---
date: 2026-11-13
tags:
  - aws-exam
---
Covered Lambda functions today. It's a pretty major topic for the AWS exam.

The main feature about Lambda functions is that it's serverless, which means you do not have to manage a server. You, as a client can trigger the function to get some information back which is the synchronous approach. You then have to wait for the Lambda to return back information. The alternative is the asynchronous approach where the caller will invoke the Lambda but not need the output back i.e. if there's an event that causes the Lambda to be triggered, the output from the Lambda could go somewhere else i.e. destinations. 

For Lambda to access other applications i.e. S3 file or SNS or something else, it needs the execution role. Event source mappings may be needed for polling. But for other applications to call Lambda, they need to be added to the Resource based policy for Lambda. 

There's some limits that have to be known for the exam:
- there's a 10G maximum for memory allocation
- there's a 15 minute maximum execution time 
- environmental variables possible are only allowable upto 4 KB
- disk capacity in the temporary folder is up to 10 GB
- concurrent executions are 1000 (but these can be increased)

Eagerly looking forward to the day where I do not have to recite temporary storage size limits for Lambda functions or have to know concurrency limits at the top of my head or memorize the fields in a CloudFormation doc. Did you know AWS has services such as CloudFront, CloudFormation, CloudWatch and CloudTrail? Their naming is on par with OpenAI's earlier model naming strategy 😆
`,ie=`---
date: 2026-10-10
tags:
  - machine-learning
---
Happy to announce that I have been successful in coding logistic regression from scratch without using any ML libraries such as scikit-learn. Previously in my last entry, I covered the theory behind logistic regression and how it differs from linear regression. Although coding LR by looking up formulas was tricky, the most difficult part for me was understanding how to ensure I was performing the right order of matrix operations with numpy. 
![[Pasted image 20261010222627.png]]

The example dataset I am using has features: exam_score1 and exam_score2 and the target is binary (1, 0). 

When computing the predictions, the order of operands matters for whether we are doing the dot product of X with weights OR weights with X. The number of columns of the first matrix must equal the number of rows within the second matrix. Another way of saying this is that the inner dimensions must match. The best part is that numpy is flexible with 1D arrays and will infer orientation depending on where you put the weights. 

![[Pasted image 20261010221214.png|377]]

We know that the number of rows for the X-values will correspond to m (i.e. number of student records) and there will be only one Y-value for each of the m rows of students. As such, the weights will be (2,) as we only have two weights corresponding to the two features. X will be (m, 2) with m corresponding to the size. 

According to the [matmul documentation with numpy](), if the first argument is 1D, it will have 1 added to the front of it and if the second argument is 1D, the 1 will be appended to it. 
![[Pasted image 20261010221801.png|481]]

This means depending on the order, the numpy shape of the weights will change and it could be shaped as a row or as a column. So what we can do is do the dot product of X @ weights which means this is interpreted like (m,2) @ (2,1). This will work! The output shape is (m,) with one prediction per student, and b can be added to each.
If it was the other way around with (1,2) @ (m,2) here the inner dimensions do not match, and numpy will throw an error. 

`,se=`---
tags:
  - probability
  - machine-learning
date: 2026-09-24
---
Short note for today. Spent some time getting my website updated so I can upload my daily-learnings. I set up a folder to store my Markdown notes (I'm using Obsidian as my UI) and have the folder synced to Github to make this daily learning writing process as easy as possible.
Lots of learnings today:
1) Re-learned that the logistic regression function is basically the linear regression model outputs (weights * x-values plus b-intercept) - after it is transformed by going through the sigmoid function. Since the outputs of the sigmoid function are between 0 and 1, this means the logistic function can have its outputs interpreted as a probability.  
![[Pasted image 20260925014557.png]]

2) Weighted probabilities. I tried a weighted-probability [puzzle](https://leetcode.com/problems/random-pick-with-weight/) today which was definitely challenging. I understand the way to solve these problems in general is to take the number of possible outcomes and ascribe probabilities for the range depending on the problem. This problem in particular requires you to compute prefix sums so this means it's probability of it or a number below it is equal to it's prefix sum over sum of all numbers. You then are asked to return an index - and if you randomly generate a number in the range of the prefix-sum total, you can identify which index would be returned. This type of thinking is something I understand now and will further develop. 
3) Started using Muse. Hehe I call mine Rocky. 
[![Rocky amaze - “Fist My Bump!” - Project Hail Mary Andy Weir T-Shirt|403](https://images.teepublic.com/derived/production/designs/79318467_0/1756103300/i_p:c_ffffff,s_630,q_90.jpg)](https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fwww.teepublic.com%2Ft-shirt%2F79318467-rocky-amaze-fist-my-bump-project-hail-mary-andy-we&ved=0CBYQjRxqFwoTCKCfz9iIiZcDFQAAAAAdAAAAABA5&opi=89978449)`,re=`---
date: 2026-09-28
tags:
  - algorithms
  - machine-learning
---
Hallo gentlest readers. Today was the start of the work week and work projects are going crazy. Lots to do. After work, I did try to allocate time for a daily [LC](https://leetcode.com/submissions/detail/2156207093/) of the day, an exercise I do to prevent my brain from atrophying.
In this problem, I needed to re-position the array elements such that non-zero elements were moved to the beginning and then zero elements afterwards, while keeping the order of the non-zero elements. I was initially stupid and coded up an approach that involved looping over each element, and then swapping elements if they were non-zero with a zero-element. After I got the worst-time complexity score known to man (O(N2) with the repeated swapping), I watched a video and learned that a better way to solve this problem would be to move the non-zero elements to the beginning of the array (keeping track of exactly where with something like a last-seen pointer) and then replacing all elements after that pointer with a zero - this is O(N). Bam! Super elegant. 

Next, also revised logistic regression. I re-learned that the cost function for logistic regression is not the same as for linear regression (the squared cost error) due to the fact that you cannot obtain a convex function with plugging the sigmoid in the cost-function and if used, you would end up with many local minima instead of a global minimum during gradient descent. Instead, this other cost function log loss (binary cross-entropy) can be used.

Further, to prevent overfitting with regression there are 3 methods:
- Increase number of training examples -> the model will likely find a more generalizable model that does not have high variance
- Work on feature selection -> Can combine or exclude features even with the same amount of training data and see if this improves model
- Regularization ->  Shrink the parameter weights towards 0
	- L1 reduces some weights to 0, in effect removing them 
	- L2 shrinks all weights towards 0, but never 0
`,le=`---
date: 2026-10-07
tags:
  - machine-learning
---
Have come quite a long way to re-understanding logistic regression today. I find Andrew Ng’s lectures very helpful for gaining intuition to think about these models. 

To review, linear regression works well when you want to predict some continuous value. However, let’s say you wanted to predict a class instead i.e. 0 or 1. If so, then you would have to set a threshold so some values are represented by the 0 class and others by the 1 class. What’s important to remember is that this linear regression line is unbounded. So if there's a change in the line depending on the data - especially on extreme ends, the line could wrongly misclassify values. Linear regression is also not great when computing probabilities as it can extend below 0 and above 1. Instead, if you take this line, and transform it through the sigmoid function - you will get the logistic function which outputs a probability (P). What's most important about this curve, is that it is bounded so if you have very small X-values, the line will asymptote towards 0 and if you have very very large X-values, the line will asymptote towards 1. 
![[Pasted image 20261007205245.png]]

If you needed to interpret this model such as through the following example, you consider the log of odds. For instance, defaulting increases by 0.102 log of odds with every day of being delinquent ;) The log odds of defaulting with B-usage is 0.008 higher compared to not having B-usage. (I'm definitely off in my interpretation of these acronyms, forgive me reader as I pulled this image from Google).  ![[Pasted image 20261007205532.png]]

In order to retrieve the best logistic regression function, the method of Maximum Likelihood Estimation is used which gives us the cost function for logistic regression. The cost function from linear regression cannot be used as the squared-difference between prediction through sigmoid and the actual target label would result in a non-convex curve. This means gradient descent may not be able to find the global minimum and could land in a local minimum instead.![[Pasted image 20261007205955.png]]
To find the best line, we use the process of gradient descent: you compute the derivative of the cost to update the weights and b-value by taking a step (through learning rate) in the opposite direction of the derivative. This means you get values that are closer to the minimum cost/error. We repeat this process until the costs/error plateaus. These are the formulas here. ![[Pasted image 20261007210256.png]]

`,ce=`---
date: 2026-11-26
tags:
  - agents
---
Hello readers! As I have completed my AWS certification, we are now back to our regularly scheduled programming! I never again want to hear or discuss data stream sharding in my lifetime (or atleast a week or two).

Today I thought I would talk about memory - a subcomponent of agent systems. I'll explain why memory is so interesting to me further below. Memory refers to a module that records agent experiences and is needed for agents, especially when they are performing long horizon tasks as the current context window may be unable to hold all the event stream data.  

I came across this paper [Generative Agents: Interactive Simulacra of Human Behavior](https://arxiv.org/abs/2304.03442) while doing research into memory to understand more about how I can score memories effectively. 
It's an interesting paper and I could dedicate a whole another log to get into it completely. In brief, the researchers enabled twenty-five agents to interact with each other using natural language in a Smallville/sandbox environment to participate in social behaviors. 
![[Pasted image 20261126223200.png]]
"For example, starting with only a single user-specified notion that one agent wants to throw a Valentine’s Day party, the agents autonomously spread invitations to the party over the next days, make new acquaintances, ask each other out on dates to the party, and coordinate to show up for the party together at the right time"

When agents are interacting in their environment, they will look at their memory stream and retrieve relevant memories to determine their next actions. These memories retrieved can help agents determine plans and they can use their memories to guide their reflections which will go back into the memory stream for future uses. 

![[Pasted image 20261126223645.png]]

When it comes to memory, this is the scoring used in the paper: 
1) recency - higher score to memory that was more recent. Can use exponential decay functions to creating scoring algos so recent memories score higher. 
2) importance - higher score to memories that are more important and in this paper, they just prompted the language model to output integer scores at the time of creating the memory object. 
3) relevance - higher score to memory objects related to current situation based on query memory. This is with creating embedding vectors of the memory and then creating a score for relevancy based on the current query's memory vector. 

Based on many memories, reflections can be created. These are higher-level and generated periodically. The agent's recent memories can be queried to extract key insights and can be stored in the memory stream. This allows agents to reflect on memories as well as reflections.  

Memory was something that was most interesting to me. When it comes to agents such as OpenClaw from earlier this year, or rather any agent - we see instances of the agent performing actions that don't align with user visions e.g. deleting all emails even though the user may have requested to not have emails deleted unless the agent had confirmed with the user. The fact that the agent may have continued to do so means there's could have been a failure in the memory module because from the agent perspective, the importance of this specific user instruction was not given high importance. Such errors are helpful for debugging as following this mistake, the memory module can be reprogrammed to enable better importance scoring algorithms. 

But of course, memory is only one piece. I'll be exploring future pieces of the puzzle in future logs. Sidenote: I think it's so interesting how researchers are abstracting human processes and behaviours to replicate in AI agents. `,he=`---
date: 2026-10-26
tags:
  - neural-networks
  - machine-learning
---

Update: Have really enjoyed brushing up on my AI/ML fundamentals and through my daily-note learning series, reviewing notes and fundamentals that I had known like the back of my hand at one point in time. 

- As discussed in previous notes, the activation functions used can vary especially for hidden and output layers
- why are activation functions needed?
	- if only linear activation functions used in all units, no different than a linear regression model - linear function of a linear function is just linear
- for multiclass classification, can use softmax function
- the function involves computing each output, exponentiating the outputs and then divide each by the sum of all exponentiated outputs of other neurons (itself included)
![[Pasted image 20261026202606.png|386]]
- There is a unique feature about this activation function compared to other activation functions, which is that each output requires **all element**-wise exponentiated outputs to be computed before computing the final proportion to generate final activations
	- With application in Tensorflow, need to apply numerical stability (linear activation function and then loss with SparseCategoricalCrossEntropy, from_logits). Then need to apply \`tf.nn.softmax\` to convert back to probabilities.
![[Pasted image 20261026203927.png|544]]

- In general, Adam (Adaptive Moment estimation) Algorithm can adjust the learning rate/alpha so in gradient descent, you can reach minimum faster
	- each weight, bias will get it own learning rate
	- if parameters are moving in same direction, increase learning rate
	- but if parameters are oscillating, decrease learning rate 

What are convolution layers?
- Each unit will only receive a region/limited window of previous layer's activations, not all
- reasons?
	- faster computation 
	- less training data/less prone to overfitting
- CNN = when a neural network has many convolutional layers
`,de=`---
date: 2026-10-22
tags:
  - neural-networks
  - machine-learning
---
Training a neural network involves 3 steps:
1) Create the neural network (covered in previous note)
2) Determine the loss function/cost function to be used.
	- If dealing with a binary classification problem, can use binary cross entropy
	- If regression, can use mean squared error
3) Use gradient descent to update weights to minimize loss/cost function.

- When it comes to activation functions, these are the commonly used functions:
	- ReLU
		- The function is g(z) = max(0, z)
	- Linear Activation Function. 
		- The function is g(z) = z
	- Sigmoid Function
		- The function is g(z) = 1/(1+e^(-z)) 
We need activation functions in a neural network different than just linear functions in order to capture non-linear patterns in the data. 

There's a reason the field has progressed towards using ReLU activation functions (especially within the hidden layers).
It's because:
1) Compared to sigmoid function which includes exponentials, it is quicker to compute ReLU and this leads to more efficiency during gradient descent.
2) The sigmoid function has two parts of the graph that are flat, so minimizing the loss with gradient descent process is harder than in ReLU which only has a single flat portion in the curve. This causes a vanishing gradient problem because the partial derivative in these regions would be close to 0 in these flat regions which means that weight updates would stall.
However, for the output layer (depending on the final answer), the above activation functions may be useful in those cases.`,ue=`---
date: 2026-10-11
tags:
  - machine-learning
  - neural-networks
---
Had a good revision of Neural Networks for multi-class classification today. I'll cover the basics in this entry, and neural network training in a future note. The first question you might have is why you would choose neural network models instead of traditional models for example, logistic regression. It's because neural networks do perform better than traditional models as they learn their own features. Face detection is a common example with earlier layers for differentiating edges, middle layers for face elements and shapes, and overall faces in later layers. Further, performance improves especially with greater volumes of data, which in today's world, we markedly do not have a shortage of. Traditional models instead would have plateau effects with performance even with increasing data. 

This is a visual of a neural network:
![[Pasted image 20261011213349.png|309]]
- You have an input layer and then an output layer, and layers in the middle which are referred to as hidden layers. Note: when we discuss the amount of layers, we refer to the total amount of layers minus the initial input layer.
- You can specify amount of 'hidden layers' and this is something you would tune as well as number of neurons within each layer
- Each neuron has an activation function e.g. sigmoid, ReLU
- The activations from the previous layer flow into each neuron. This is where matrix multiplications of the weights with the activations/or input layer is computed, and the bias is added. This is then transformed by the activation function to make the activation value that will compose the activation-vector, that is forward propagated to the next layer
- Why do we have activation functions? This is to [capture nonlinearities](https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions) between features and the label in the target problem you are modelling. Adding more layers will not help unless you have non-linear activation functions as the neural network would only be learning to model linear patterns. The ReLU activation function for instance is not linear and it returns anything < 0 as 0 and if anything greater than or equal to 0, the original input value. It's commonly used within hidden layer neurons.
![[Pasted image 20261011214837.png|245]]

- With multi-class classification, the total amount of neurons that will be composing the output layer will correspond to the number of classes. For example, if 10 classes, there will be 10 neurons within the final output layer (and if using Softmax activation function), these outputs are the probabilities for each class summing to 1. `,me=`---
date: 2026-10-21
tags:
  - machine-learning
  - neural-networks
---
![[Pasted image 20261021211749.png|344]]

Apologies for the longer than usual absence. Had a very fun weekend away from technology (cottage trip) and then immediately entered a very busy week of work! I am a little busy but wanted to revise code for neural network using TensorFlow. Maybe one day I'll attempt to code this from scratch! 

Above, I’m creating a model with 3 layers of 25, 15, and 1 unit/neuron. Each neuron uses a sigmoid activation, the same function used in logistic regression, so every neuron outputs a value between 0 and 1, a measure to how strongly it’s 'activating.' The final single neuron gives the probability that y = 1, which means this is a binary classifier.

The model is made with Sequential. Compile then decides how it learns. You have the loss function (binary cross-entropy) and the optimizer (Adam, with a learning rate of 0.001)

What’s interesting is that the actual learning, i.e. backpropagation, happens behind the scenes in Fit. Here it fits to X and y for 20 epochs, where one epoch is a full pass through the data.`,ge=`---
date: 2026-11-17
tags:
  - aws-exam
---
Sometimes I have to use public and private keys in my web applications and I had been blindly following AI prompts for doing this but a few days ago, I figured this out the whole rigamarole of ***why*** while revising the encryption section for the ... you guessed it ... pending AWS exam. 

Using a combination of public and private keys is an asymmetric method of encryption. Using only a single key is the symmetric method and the same key is used for encrypting and decrypting. 

Public keys can be shared and private keys are secret. The way that it works if your website is connected to a database for retrieving user account information - is that before database is stored, it's encrypted with the public key. Then in the server, that's where the private key lives (in config/env). When a user needs data, the server uses the private key to decrypt and then send it back to the browser. 

`,pe=`---
date: 2026-11-12
tags:
  - aws-exam
---
I've solved algorithm problems with queues before, but today is the first time I've learned how these are actually implemented in AWS infrastructure. Queues are data structures that embody the FIFO philosophy much like the philosophy of real-life queues: first-in-first-out. 

![SpongeBob SquarePants - When Worlds Collide|264](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXuNK9alj96ChDOAzMZlKxFc0DpkN3BEOxlZAjyWzF7w&s=10)

It turns out this data structure is used in AWS SQS (Simple Queue Service). Here, if there are events from Application A that need to go to Application B, instead of it directly connecting, the items from A can be placed in a SQS. Then Application B will process items from the queue. You might be wondering why?

This type of service is helpful when needing to make sure both applications (especially B) are not over capacity. Application B will only accept items from the queue if it has finished processing it's current events at its own pace. Then it will accept from the queue and this design keeps both applications from being over capacity and no events are lost! Hurrah! 
`,ye=`---
date: 2026-11-10
tags:
  - aws-exam
---
Just finished Sec18 for my AWS exam study which covered CloudFormation. This is basically a document that declaratively lets you provision AWS resources so you don't have to work in the UI. The pros are that you have this code, can version control. 
There's a template you have to follow but there are all of these commands that we have to know for the exam.
!Ref means a reference in your YAML document to resources or parameters that are returned. !FindInMap means you can look up values in a static mapping table which plugs into your template. 
There's !GetAtt which means getting attributes from resources. 
It's a lot ngl and less intuitive than other sections of this course. 

![[Pasted image 20261110224712.png|378]]`,fe=`---
date: 2026-09-27
tags:
  - tools
---
Had a fun and relaxing weekend! Did not get to go textbook-heavy but on Sunday night, I thought I would watch some videos on Docker/containers to improve my understanding of this area. 
As a DS, all I previously knew is that Docker allows applications to be run in the same way regardless of machine/system being used. Came across this funny slide hehe in one of the videos I [watched](https://www.youtube.com/watch?v=DQdB7wFEygo)
![[Pasted image 20260927232447.png|411]]

Now I understand the reason Docker is useful is because it combines
1) image - which contains the code, runtimes, tools/instructions, library, configs etc. to run it 
2) containers - running instance of the image 

With one image, many containers can be made so the same code can be run in identical ways on any machine. Next steps will involve implementing for personal projects. `,we="/assets/C115D99F-F0E1-4F7F-A4D9-D96EAB3A9B7E_1_201_a-BncNMoxS.webp",be="/assets/Pasted%20image%2020260924191300-DEUuIQbG.webp",ve="/assets/Pasted%20image%2020260925014557-MRPlskpx.webp",ke="/assets/Pasted%20image%2020260927232447-Cn_rue6I.webp",Ae="/assets/Pasted%20image%2020261007205245-BVMDblL7.webp",xe="/assets/Pasted%20image%2020261007205532-Dyq6xOKM.webp",Ie="/assets/Pasted%20image%2020261007205955-tozaL1Ic.webp",Se="/assets/Pasted%20image%2020261007210256-CEIgetVY.webp",Te="/assets/Pasted%20image%2020261010221214-RBCnUAcG.webp",Oe="/assets/Pasted%20image%2020261010221801--S4qmuCl.webp",_e="/assets/Pasted%20image%2020261010222627-BqqGPLlw.webp",je="/assets/Pasted%20image%2020261011213349-Bc5rDfvW.webp",Pe="/assets/Pasted%20image%2020261011214837-CYAyvsUU.webp",De="/assets/Pasted%20image%2020261021211749-DPr_aP8T.webp",Le="/assets/Pasted%20image%2020261026202606-fujYf4u1.webp",ze="/assets/Pasted%20image%2020261026203927-Cs3xN9Ig.webp",He="/assets/Pasted%20image%2020261031221025-4X2sO6Fw.webp",Ce="/assets/Pasted%20image%2020261103200303-U4a-RjgN.webp",qe="/assets/Pasted%20image%2020261104105551-9WZ-6hn6.webp",Ne="/assets/Pasted%20image%2020261104112037-C5tIhP14.webp",Re="/assets/Pasted%20image%2020261105101914-p1v5JKg6.webp",Ee="/assets/Pasted%20image%2020261105212516-2l8nH3-S.webp",Fe="/assets/Pasted%20image%2020261107222406-D86Nh-E3.webp",Me="/assets/Pasted%20image%2020261108222635-DPjUR6KU.webp",We="/assets/Pasted%20image%2020261110224712-CEXCAIbs.webp",Be="/assets/Pasted%20image%2020261111205545-BBYBZ1R-.webp",Xe="/assets/Pasted%20image%2020261114200743-BUjB-Apc.webp",Ue="/assets/Pasted%20image%2020261125094007-OhQyQfBF.webp",Je="/assets/Pasted%20image%2020261125095434-D8BwK6z_.webp",Ye="/assets/Pasted%20image%2020261126223200-BmopxMj1.webp",Qe="/assets/Pasted%20image%2020261126223645-CKMs3QtV.webp",Ze="/assets/Pasted%20image%2020261127185946-CstG-SlE.webp",Ge="data:image/webp;base64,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",Ve="data:image/webp;base64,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",Ke="data:image/webp;base64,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",$e="/assets/Pasted%20image%2020261129190628-CEVUMfTw.webp",et="/assets/Pasted%20image%2020261129190848-CaQtSFig.webp",tt="2026-11-20",nt="2026-11-15",at={"AWS exam prep":"2026-11-02","Happy Diwali!":"2026-11-08","LEGB scoping rules":"2026-11-01","S3 Storage":"2026-11-05","agent systems":"2026-11-27","agentic evals are not an afterthought":"2026-11-05","ai spending and diffusion":"2026-11-11","algorithm challenges":"2026-09-25","call me for your architecture diagram interpretation needs":"2026-11-04","data informs beliefs, beliefs do not inform data":"2026-10-03","data systems":"2026-11-07","design patterns for agent systems":"2026-11-29","developer exam takeaways":"2026-11-25","docker concepts":"2026-10-31",ec2:tt,"elastic container service summary":"2026-11-09","error codes":"2026-11-14","first entry! linear regression from scratch":"2026-09-24","how the internet mafia works":"2026-11-03",idempotency:nt,"lambda functions":"2026-11-13","logistic regression from scratch":"2026-10-10","logistic regression learnings and probabilities":"2026-09-25","logistic regression learnings":"2026-09-28","logistic regression revision":"2026-10-07","memory with agents in Smallville":"2026-11-26","multiclass neural networks":"2026-10-23","neural net training":"2026-10-22","neural nets review":"2026-10-10","neural nets with Tensorflow":"2026-10-19","public and private keys":"2026-11-17","queues!":"2026-11-12","so many commands":"2026-11-10","what does Docker do?":"2026-09-27"},ot=Object.assign({"../content/daily/AWS exam prep.md":R,"../content/daily/Happy Diwali!.md":E,"../content/daily/LEGB scoping rules.md":F,"../content/daily/S3 Storage.md":M,"../content/daily/agent systems.md":W,"../content/daily/agentic evals are not an afterthought.md":B,"../content/daily/ai spending and diffusion.md":X,"../content/daily/algorithm challenges.md":U,"../content/daily/call me for your architecture diagram interpretation needs.md":J,"../content/daily/data informs beliefs, beliefs do not inform data.md":Y,"../content/daily/data systems.md":Q,"../content/daily/design patterns for agent systems.md":Z,"../content/daily/developer exam takeaways.md":G,"../content/daily/docker concepts.md":V,"../content/daily/ec2.md":K,"../content/daily/elastic container service summary.md":$,"../content/daily/error codes.md":ee,"../content/daily/first entry! linear regression from scratch.md":te,"../content/daily/how the internet mafia works.md":ne,"../content/daily/idempotency.md":ae,"../content/daily/lambda functions.md":oe,"../content/daily/logistic regression from scratch.md":ie,"../content/daily/logistic regression learnings and probabilities.md":se,"../content/daily/logistic regression learnings.md":re,"../content/daily/logistic regression revision.md":le,"../content/daily/memory with agents in Smallville.md":ce,"../content/daily/multiclass neural networks.md":he,"../content/daily/neural net training.md":de,"../content/daily/neural nets review.md":ue,"../content/daily/neural nets with Tensorflow.md":me,"../content/daily/public and private keys.md":ge,"../content/daily/queues!.md":pe,"../content/daily/so many commands.md":ye,"../content/daily/what does Docker do__QMARK__.md":fe}),it=Object.assign({"../content/daily/media/C115D99F-F0E1-4F7F-A4D9-D96EAB3A9B7E_1_201_a.webp":we,"../content/daily/media/Pasted image 20260924191300.webp":be,"../content/daily/media/Pasted image 20260925014557.webp":ve,"../content/daily/media/Pasted image 20260927232447.webp":ke,"../content/daily/media/Pasted image 20261007205245.webp":Ae,"../content/daily/media/Pasted image 20261007205532.webp":xe,"../content/daily/media/Pasted image 20261007205955.webp":Ie,"../content/daily/media/Pasted image 20261007210256.webp":Se,"../content/daily/media/Pasted image 20261010221214.webp":Te,"../content/daily/media/Pasted image 20261010221801.webp":Oe,"../content/daily/media/Pasted image 20261010222627.webp":_e,"../content/daily/media/Pasted image 20261011213349.webp":je,"../content/daily/media/Pasted image 20261011214837.webp":Pe,"../content/daily/media/Pasted image 20261021211749.webp":De,"../content/daily/media/Pasted image 20261026202606.webp":Le,"../content/daily/media/Pasted image 20261026203927.webp":ze,"../content/daily/media/Pasted image 20261031221025.webp":He,"../content/daily/media/Pasted image 20261103200303.webp":Ce,"../content/daily/media/Pasted image 20261104105551.webp":qe,"../content/daily/media/Pasted image 20261104112037.webp":Ne,"../content/daily/media/Pasted image 20261105101914.webp":Re,"../content/daily/media/Pasted image 20261105212516.webp":Ee,"../content/daily/media/Pasted image 20261107222406.webp":Fe,"../content/daily/media/Pasted image 20261108222635.webp":Me,"../content/daily/media/Pasted image 20261110224712.webp":We,"../content/daily/media/Pasted image 20261111205545.webp":Be,"../content/daily/media/Pasted image 20261114200743.webp":Xe,"../content/daily/media/Pasted image 20261125094007.webp":Ue,"../content/daily/media/Pasted image 20261125095434.webp":Je,"../content/daily/media/Pasted image 20261126223200.webp":Ye,"../content/daily/media/Pasted image 20261126223645.webp":Qe,"../content/daily/media/Pasted image 20261127185946.webp":Ze,"../content/daily/media/Pasted image 20261129184629.webp":Ge,"../content/daily/media/Pasted image 20261129185603.webp":Ve,"../content/daily/media/Pasted image 20261129185958.webp":Ke,"../content/daily/media/Pasted image 20261129190628.webp":$e,"../content/daily/media/Pasted image 20261129190848.webp":et}),st=Object.values([at])[0]||{},P=Object.fromEntries(Object.entries(it).map(([t,a])=>[t.split("/").pop(),a])),O=t=>t.trim().replace(/^["']|["']$/g,"");function rt(t){const a=t.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);if(!a)return{data:{},body:t};const o={};let s=null;for(const r of a[1].split(/\r?\n/)){const h=r.match(/^\s+-\s*(.*)$/);if(h&&s){Array.isArray(o[s])||(o[s]=[]),o[s].push(O(h[1]));continue}const c=r.match(/^([\w-]+):\s*(.*)$/);if(!c)continue;s=c[1];const u=c[2].trim();o[s]=u.startsWith("[")&&u.endsWith("]")?u.slice(1,-1).split(",").map(O).filter(Boolean):O(u)}return{data:o,body:t.slice(a[0].length)}}function lt(t,a,o){const s=a.split("/").pop(),r=P[s]||P[s.replace(/\.[^.]+$/,".webp")];return r?`![${s}](<${r}>${o?` "${o}"`:""})`:""}function ct(t){return t.replace(/%%[\s\S]*?%%/g,"").replace(/!\[\[([^\]|#]+\.(?:png|jpe?g|gif|webp|svg))(?:\|(\d+)(?:x\d+)?)?\]\]/gi,lt).replace(/!\[\[[^\]]*\]\]/g,"").replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]|#]+)(?:#[^\]]*)?\]\]/g,"$1").replace(/^## Notes\s*$/m,"").trim()}const ht=/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$|`[^`\n]+`/gm,dt=/\uE000(\d+)\uE000/g;function ut(t,a){const o=[],s=t.replace(ht,h=>`${o.push(h)-1}`);return a(s,h=>h.replace(dt,(c,u)=>o[u]))}const mt=/^\d{4}-\d{2}-\d{2}$/;function gt(t,a){const o=t.match(/\d{4}-\d{2}-\d{2}/),s=o?o[0]:a.date||a.created||st[t]||"",r=new Date(`${String(s).slice(0,10)}T12:00:00`);return isNaN(r)?null:r}const pt=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"note",f=Object.entries(ot).map(([t,a])=>{const o=t.split("/").pop().replace(/\.md$/,"").replace(/__QMARK__/g,"?").replace(/__HASH__/g,"#"),s=pt(o),{data:r,body:h}=rt(a);let c=r.title;const u=ut(h,(m,w)=>{let i=ct(m);const y=i.match(/^# (.+)$/m);return!c&&y&&(c=w(y[1].trim()),i=i.replace(y[0],"").trim()),w(i)});!c&&!mt.test(o)&&(c=o);const g=gt(o,r),b=(Array.isArray(r.tags)?r.tags:r.tags?[r.tags]:[]).map(m=>m.replace(/^#/,"")).filter(m=>m&&m!=="daily"),v=u.split(/\s+/).filter(Boolean).length;return{slug:s,title:c||(g?g.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}).toLowerCase():s),date:g,tags:b,content:u,minutes:Math.max(1,Math.round(v/200))}}).filter(t=>t.content).sort((t,a)=>(a.date||0)-(t.date||0)),yt=1440*60*1e3,ft=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],I=t=>{const a=new Date(t);return a.setHours(12,0,0,0),a},_=(t,a)=>I(new Date(t.getTime()+a*yt)),A=t=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`,wt=t=>t.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}).toLowerCase();function bt(t){const a=I(new Date(t,0,1)),o=I(new Date(t,11,31)),s=_(a,-a.getDay()),r=[],h=[];for(let c=0,u=s;u<=o;c+=1,u=_(u,7)){const g=Array.from({length:7},(v,m)=>_(u,m));r.push(g);const b=g.find(v=>v.getDate()===1&&v.getFullYear()===t);b&&h.push({week:c,label:ft[b.getMonth()]})}return{weeks:r,monthLabels:h}}const vt=({notes:t})=>{const a=t.filter(i=>i.date),o=I(new Date),s=p.useMemo(()=>new Map(a.map(i=>[A(i.date),i])),[t]),r=a.length?I(new Date(Math.min(...a.map(i=>i.date)))):o,h=[];for(let i=o.getFullYear();i>=r.getFullYear();i-=1)h.push(i);const[c,u]=p.useState(h[0]),{weeks:g,monthLabels:b}=p.useMemo(()=>bt(c),[c]),[v,m]=p.useState(null),w=p.useRef(null);return p.useEffect(()=>{w.current&&(w.current.scrollLeft=c===o.getFullYear()?w.current.scrollWidth:0)},[c]),a.length===0?null:e.jsxs("section",{className:"cal","aria-label":"Writing calendar",children:[h.length>1&&e.jsx("div",{className:"cal-years",role:"group","aria-label":"Year",children:h.map(i=>e.jsx("button",{type:"button","aria-pressed":i===c,onClick:()=>u(i),children:i},i))}),e.jsxs("div",{className:"cal-card",children:[e.jsx("div",{className:"cal-scroll",ref:w,children:e.jsxs("div",{className:"cal-grid",style:{gridTemplateColumns:`repeat(${g.length}, var(--cal-box))`},children:[b.map(i=>e.jsx("span",{className:"cal-month",style:{gridColumn:i.week+1,gridRow:1},children:i.label},i.label)),g.flatMap((i,y)=>i.map(n=>{if(n.getFullYear()!==c)return null;const d=A(n),l=s.get(d),k={gridColumn:y+1,gridRow:n.getDay()+2},j={className:"cal-day","data-future":n>o,"data-today":d===A(o),style:k};if(!l)return e.jsx("span",{...j},d);const S=`${wt(n)} · ${l.title}`;return e.jsx(x,{to:`/daily/${l.slug}`,...j,"data-filled":!0,"aria-label":S,title:S,onMouseEnter:()=>m(S),onMouseLeave:()=>m(null),onFocus:()=>m(S),onBlur:()=>m(null)},d)})),r.getFullYear()===c&&e.jsx("span",{className:"cal-started",style:{gridColumn:g.findIndex(i=>i.some(y=>A(y)===A(r)))+1,gridRow:9},children:"↑ started"})]})}),e.jsx("p",{className:"cal-hover","aria-live":"polite",children:v||" "})]})]})},kt=p.lazy(()=>N(()=>import("./NoteMarkdown-Ciab5uqZ.js"),__vite__mapDeps([0,1,2]))),z=t=>t?t.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}).toLowerCase():"",T=t=>t?t.toLocaleDateString("en-US",{month:"long",year:"numeric"}).toLowerCase():"undated";function H({tags:t}){return t.length===0?null:e.jsx("span",{className:"daily-tags",children:t.map(a=>e.jsxs("span",{children:["#",a]},a))})}function C({note:t}){return e.jsx("div",{className:"daily-body",children:e.jsx(p.Suspense,{fallback:e.jsx("p",{className:"daily-loading",children:"loading…"}),children:e.jsx(kt,{content:t.content})})})}function At({slug:t}){const a=f.findIndex(h=>h.slug===t),o=f[a];D(o?o.title:"Daily logs");const s=f[a-1],r=f[a+1];return e.jsxs("main",{children:[e.jsx(L,{subtitle:"Daily logs about what I'm learning"}),e.jsx("p",{children:e.jsx(x,{to:"/daily",children:"← all notes"})}),o?e.jsxs("article",{children:[e.jsxs("p",{className:"daily-date",children:[z(o.date)," · ",o.minutes," min"]}),e.jsx("h1",{className:"daily-single-title",children:o.title}),e.jsx(H,{tags:o.tags}),e.jsx(C,{note:o}),e.jsxs("nav",{className:"daily-pager","aria-label":"More notes",children:[r?e.jsxs(x,{to:`/daily/${r.slug}`,children:["← ",r.title]}):e.jsx("span",{}),s&&e.jsxs(x,{to:`/daily/${s.slug}`,children:[s.title," →"]})]})]}):e.jsx("p",{children:"This note isn't published."})]})}const It=()=>{const{slug:t}=q();D(t?null:"Daily logs");const[a,o]=p.useState("all"),[s,r]=p.useState(!1),[h,c]=p.useState(()=>new Set),u=n=>c(d=>{const l=new Set(d);return l.has(n)?l.delete(n):l.add(n),l}),[g,b]=p.useState(()=>new Set([T(new Date)])),v=n=>b(d=>{const l=new Set(d);return l.has(n)?l.delete(n):l.add(n),l}),m=n=>{o(n),b(n==="all"?new Set([T(new Date)]):new Set(f.filter(d=>d.tags.includes(n)).map(d=>T(d.date))))};if(t)return e.jsx(At,{slug:t});const w=["all",...new Set(f.flatMap(n=>n.tags))],i=f.filter(n=>a==="all"||n.tags.includes(a)),y=[];return i.forEach(n=>{const d=T(n.date),l=y.find(k=>k.label===d);l?l.notes.push(n):y.push({label:d,notes:[n]})}),e.jsxs("main",{children:[e.jsx(L,{subtitle:"Daily logs about what I'm learning"}),f.length===0?e.jsx("p",{className:"daily-empty",children:"No notes yet. Check back soon."}):e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"daily-intro",children:"I try to write a few days a week. Some days I revisit fundamentals. Other days I dig into what I'm learning for work or topics I'm exploring for myself."}),e.jsx(vt,{notes:f}),w.length>1&&e.jsxs("div",{className:"daily-filters-wrap",children:[e.jsx("div",{id:"daily-filters",className:"daily-filters","data-expanded":s,role:"group","aria-label":"Filter by tag",children:w.map(n=>e.jsxs("button",{type:"button","aria-pressed":a===n,onClick:()=>m(n),children:["#",n," ",e.jsx("span",{className:"daily-count",children:n==="all"?f.length:f.filter(d=>d.tags.includes(n)).length})]},n))}),e.jsx("button",{type:"button",className:"daily-filters-more","aria-expanded":s,"aria-controls":"daily-filters",onClick:()=>r(n=>!n),children:s?"show fewer tags ▴":"show all tags ▾"})]}),y.map(n=>{const d=g.has(n.label);return e.jsxs("section",{children:[e.jsx("h2",{className:"daily-month",children:e.jsxs("button",{type:"button",className:"daily-month-toggle","aria-expanded":d,onClick:()=>v(n.label),children:[e.jsx("span",{className:"daily-month-caret","aria-hidden":"true",children:"▾"}),n.label,e.jsx("span",{className:"daily-month-count",children:n.notes.length})]})}),d&&e.jsx("ul",{className:"daily-entries",children:n.notes.map(l=>{const k=h.has(l.slug);return e.jsxs("li",{className:"daily-entry","data-open":k,children:[e.jsxs("div",{className:"daily-row",children:[e.jsxs("button",{type:"button",className:"daily-toggle","aria-expanded":k,onClick:()=>u(l.slug),children:[e.jsx("span",{className:"daily-date",children:z(l.date)}),e.jsxs("span",{className:"daily-heading",children:[e.jsx("span",{className:"daily-title",children:l.title}),e.jsx(H,{tags:l.tags})]}),e.jsxs("span",{className:"daily-meta",children:[l.minutes," min"]})]}),e.jsx(x,{to:`/daily/${l.slug}`,className:"daily-open","aria-label":`Open ${l.title} on its own page`,children:"open ↗"})]}),k&&e.jsx(C,{note:l})]},l.slug)})})]},n.label)})]})]})};export{It as default};
