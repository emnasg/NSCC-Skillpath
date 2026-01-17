import { useState, useEffect, useRef } from "react";
import { Button } from "../../../components/ui/button.jsx";
import { useSkills } from "../../skills/hooks.js";
import { useSaveUserSkills } from "../../profile/hooks.js";
import { useAuth } from "../../../auth/useAuth.js";
import { Loader2, X, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../utils/constants.js";
import { toast } from "../../../utils/toast.js";
import logo from "../../../assets/logo.svg";

export const SkillsPage = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { data: skills = [], isLoading: isLoadingSkills } = useSkills();
  const { mutate: saveSkills, isPending } = useSaveUserSkills();

  const [selectedStrengths, setSelectedStrengths] = useState([]);
  const [selectedLearningNeeds, setSelectedLearningNeeds] = useState([]);
  const [showStrengthsDropdown, setShowStrengthsDropdown] = useState(false);
  const [showLearningNeedsDropdown, setShowLearningNeedsDropdown] =
    useState(false);

  const strengthsDropdownRef = useRef(null);
  const learningNeedsDropdownRef = useRef(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
    }
  }, [isAuthenticated, navigate]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        strengthsDropdownRef.current &&
        !strengthsDropdownRef.current.contains(event.target)
      ) {
        setShowStrengthsDropdown(false);
      }
      if (
        learningNeedsDropdownRef.current &&
        !learningNeedsDropdownRef.current.contains(event.target)
      ) {
        setShowLearningNeedsDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleStrengthSelect = (skillId) => {
    if (selectedStrengths.includes(skillId)) {
      setSelectedStrengths(selectedStrengths.filter((id) => id !== skillId));
    } else if (selectedStrengths.length < 3) {
      setSelectedStrengths([...selectedStrengths, skillId]);
    } else {
      toast.error("You can only select 3 teach skills");
    }
    setShowStrengthsDropdown(false);
  };

  const handleLearningNeedSelect = (skillId) => {
    if (selectedLearningNeeds.includes(skillId)) {
      setSelectedLearningNeeds(
        selectedLearningNeeds.filter((id) => id !== skillId)
      );
    } else if (selectedLearningNeeds.length < 3) {
      setSelectedLearningNeeds([...selectedLearningNeeds, skillId]);
    } else {
      toast.error("You can only select 3 learn skills");
    }
    setShowLearningNeedsDropdown(false);
  };

  const removeStrength = (skillId) => {
    setSelectedStrengths(selectedStrengths.filter((id) => id !== skillId));
  };

  const removeLearningNeed = (skillId) => {
    setSelectedLearningNeeds(
      selectedLearningNeeds.filter((id) => id !== skillId)
    );
  };

  const handleSubmit = () => {
    if (selectedStrengths.length !== 3) {
      toast.error("Please select exactly 3 teach skills");
      return;
    }
    if (selectedLearningNeeds.length !== 3) {
      toast.error("Please select exactly 3 learn skills");
      return;
    }

    if (user?.id) {
      saveSkills({
        userId: user.id,
        skillsData: {
          strengths: selectedStrengths,
          learningNeeds: selectedLearningNeeds,
        },
      });
    }
  };

  const getSkillName = (skillId) => {
    const skill = skills.find((s) => s.id === skillId);
    return skill?.name || "";
  };

  const availableStrengths = skills.filter(
    (skill) =>
      !selectedStrengths.includes(skill.id) &&
      !selectedLearningNeeds.includes(skill.id)
  );
  const availableLearningNeeds = skills.filter(
    (skill) =>
      !selectedLearningNeeds.includes(skill.id) &&
      !selectedStrengths.includes(skill.id)
  );

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-[442px] flex flex-col gap-[48px]">
        {/* Header with Logo */}
        <header className="flex flex-col gap-[16px] items-start">
          <img src={logo} alt="NSCC SkillPath" className="h-[24px]" />
          <h1 className="text-[40px] font-black tracking-[-1px] leading-[1.18] text-black">
            Let&apos;s get you started!
          </h1>
        </header>
        {/* Main Content */}
        <div className="space-y-[24px]">
          {/* Strengths Section */}
          <div className="space-y-[8px]">
            <div>
              <h3 className="text-[16px] font-medium text-black mb-0">
                What are your Superpowers?
              </h3>
              <p className="text-[16px] font-medium text-[rgba(0,0,0,0.6)]">
                Select 3 teach skills
              </p>
            </div>
            <div className="relative" ref={strengthsDropdownRef}>
              <div
                className="flex flex-wrap items-center gap-[8px] min-h-[48px] p-[12px] rounded-[8px] bg-[#edf1f4] cursor-pointer"
                onClick={() => setShowStrengthsDropdown(!showStrengthsDropdown)}
              >
                {selectedStrengths.length > 0 ? (
                  selectedStrengths.map((skillId) => (
                    <div
                      key={skillId}
                      className="flex items-center gap-[8px] px-[12px] py-[4px] bg-white rounded-[4px]"
                    >
                      <span className="text-[16px] font-medium text-black">
                        {getSkillName(skillId)}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeStrength(skillId);
                        }}
                        className="text-gray-500 hover:text-gray-700 flex-shrink-0"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                ) : (
                  <span className="text-gray-400 text-sm flex-1">
                    Select skills...
                  </span>
                )}
                <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0 ml-auto" />
              </div>
              {showStrengthsDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {isLoadingSkills ? (
                    <div className="p-4 text-center text-gray-500">
                      <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                    </div>
                  ) : availableStrengths.length > 0 ? (
                    availableStrengths.map((skill) => (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => handleStrengthSelect(skill.id)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                      >
                        {skill.name}
                      </button>
                    ))
                  ) : (
                    <div className="p-4 text-center text-gray-500 text-sm">
                      No more skills available
                    </div>
                  )}
                </div>
              )}
            </div>
            {selectedStrengths.length > 0 && (
              <p className="text-xs text-gray-500">
                {selectedStrengths.length}/3 selected
              </p>
            )}
          </div>

          {/* Learning Needs Section */}
          <div className="space-y-[8px]">
            <div>
              <h3 className="text-[16px] font-medium text-black mb-0">
                What is your Quest?
              </h3>
              <p className="text-[16px] font-medium text-[rgba(0,0,0,0.6)]">
                Select 3 learn skills
              </p>
            </div>
            <div className="relative" ref={learningNeedsDropdownRef}>
              <div
                className="flex flex-wrap items-center gap-[8px] min-h-[48px] p-[12px] rounded-[8px] bg-[#edf1f4] cursor-pointer"
                onClick={() =>
                  setShowLearningNeedsDropdown(!showLearningNeedsDropdown)
                }
              >
                {selectedLearningNeeds.length > 0 ? (
                  selectedLearningNeeds.map((skillId) => (
                    <div
                      key={skillId}
                      className="flex items-center gap-[8px] px-[12px] py-[4px] bg-white rounded-[4px]"
                    >
                      <span className="text-[16px] font-medium text-black">
                        {getSkillName(skillId)}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeLearningNeed(skillId);
                        }}
                        className="text-gray-500 hover:text-gray-700 flex-shrink-0"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                ) : (
                  <span className="text-gray-400 text-sm flex-1">
                    Select skills...
                  </span>
                )}
                <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0 ml-auto" />
              </div>
              {showLearningNeedsDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {isLoadingSkills ? (
                    <div className="p-4 text-center text-gray-500">
                      <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                    </div>
                  ) : availableLearningNeeds.length > 0 ? (
                    availableLearningNeeds.map((skill) => (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => handleLearningNeedSelect(skill.id)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                      >
                        {skill.name}
                      </button>
                    ))
                  ) : (
                    <div className="p-4 text-center text-gray-500 text-sm">
                      No more skills available
                    </div>
                  )}
                </div>
              )}
            </div>
            {selectedLearningNeeds.length > 0 && (
              <p className="text-xs text-gray-500">
                {selectedLearningNeeds.length}/3 selected
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-start">
            <Button
              onClick={handleSubmit}
              disabled={
                isPending ||
                selectedStrengths.length !== 3 ||
                selectedLearningNeeds.length !== 3
              }
              className="bg-[#004780] text-white hover:bg-[#023660]"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Start Matching"
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
