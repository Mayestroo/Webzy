import { useOnboardingStore } from '@/stores/onboarding-store'
import { StepBusinessType } from '@/components/onboarding/step-business-type'
import { StepStoreInfo } from '@/components/onboarding/step-store-info'
import { StepProducts } from '@/components/onboarding/step-products'
import { StepDesign } from '@/components/onboarding/step-design'
import { StepPublish } from '@/components/onboarding/step-publish'
import { ProgressBar } from '@/components/onboarding/progress-bar'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Rocket } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { useIsMobile } from '@/hooks/use-mobile'

const stepComponents = [
  { step: 1, component: StepBusinessType, title: 'Choose your business type', description: 'Select the category that best describes your store.' },
  { step: 2, component: StepStoreInfo, title: 'Tell us about your store', description: 'Enter your basic store details and contact information.' },
  { step: 3, component: StepProducts, title: 'Add your products', description: 'Import from Telegram or add them manually later.' },
  { step: 4, component: StepDesign, title: 'Design your store', description: 'Customize colors, fonts and upload your logo.' },
  { step: 5, component: StepPublish, title: 'Publish & Launch', description: 'Choose your subdomain and launch your store to the world.' },
]

export default function OnboardingPage() {
  const { step, setStep, businessType, storeInfo, isPublished } = useOnboardingStore()
  const isMobile = useIsMobile()

  const nextStep = () => {
    if (step === 1 && !businessType) {
      toast.error('Please select a business type')
      return
    }
    if (step === 2 && (!storeInfo?.name || !storeInfo?.city || !storeInfo?.whatsapp)) {
      toast.error('Please fill in all required fields')
      return
    }
    setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const currentStepData = stepComponents.find((s) => s.step === step)
  const CurrentStepComponent = currentStepData?.component || StepBusinessType

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex flex-col font-sans selection:bg-primary selection:text-white">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {!isPublished && <ProgressBar />}

        <main className="flex-1 flex flex-col items-center justify-start px-4 md:px-8 pb-32">
          <div className="w-full max-w-5xl space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="space-y-10"
              >
                {!isPublished && (
                  <div className="text-center space-y-2">
                    <h1 className="text-3xl md:text-4xl font-black tracking-tight">{currentStepData?.title}</h1>
                    <p className="text-white/60 text-lg">{currentStepData?.description}</p>
                  </div>
                )}

                <div className="w-full">
                  <CurrentStepComponent />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Footer Navigation */}
        {!isPublished && (
          <footer className="fixed bottom-0 left-0 w-full p-6 border-t border-white/5 bg-black/50 backdrop-blur-xl z-20">
            <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
              <Button
                variant="ghost"
                onClick={prevStep}
                disabled={step === 1}
                className="text-white/60 hover:text-white hover:bg-white/5 h-12 px-6 rounded-xl"
              >
                <ChevronLeft className="mr-2 h-5 w-5" />
                {!isMobile && 'Back'}
              </Button>

              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-white/40 hidden md:inline">
                  Step {step} of 5
                </span>
                {step < 5 ? (
                  <Button
                    onClick={nextStep}
                    className="bg-primary hover:bg-primary/90 text-white h-12 px-8 rounded-xl font-bold shadow-[0_0_20px_rgba(var(--primary),0.3)] transition-all hover:scale-105 active:scale-95"
                  >
                    Next Step
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                ) : (
                  <Button
                    disabled
                    className="bg-primary/50 text-white/50 h-12 px-8 rounded-xl font-bold cursor-not-allowed"
                  >
                    Launch Store
                    <Rocket className="ml-2 h-5 w-5" />
                  </Button>
                )}
              </div>
            </div>
          </footer>
        )}
      </div>
    </div>
  )
}
